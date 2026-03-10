from pathlib import Path
from uuid import uuid4

from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from app.config import settings
from app.database import Base, engine, get_db
from app.deps import get_current_user, require_admin
from app.models import Cake, Order, User
from app.schemas import AuthResponse, LoginRequest, OrderCreateRequest, RegisterRequest, UserPublic
from app.security import create_access_token, hash_password, verify_password


app = FastAPI(title="Bakery FastAPI Backend")
app.add_middleware(
  CORSMiddleware,
  allow_origins=settings.cors_origins,
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)

upload_path = Path(settings.upload_directory)
upload_path.mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=upload_path), name="uploads")


def serialize_order(order: Order) -> dict:
  return {
    "id": order.id,
    "userId": order.user_id,
    "customerName": order.customer_name,
    "customerEmail": order.customer_email,
    "phone": order.phone,
    "deliveryDate": order.delivery_date,
    "location": order.location,
    "instructions": order.instructions,
    "paymentMethod": order.payment_method,
    "items": order.items or [],
    "subtotal": order.subtotal,
    "deliveryFee": order.delivery_fee,
    "total": order.total,
    "status": order.status,
    "createdAt": order.created_at,
  }


def parse_csv(value: str) -> list[str]:
  return [item.strip() for item in value.split(",") if item.strip()]


def normalize_name(value: str) -> str:
  return (
    value.lower()
    .strip()
    .replace(" ", "-")
    .replace("/", "-")
  )


@app.on_event("startup")
def on_startup():
  Base.metadata.create_all(bind=engine)
  with next(get_db()) as db:
    existing_admin = (
      db.query(User)
      .filter(User.email == "admin@jeystarbakery.com")
      .first()
    )
    if not existing_admin:
      db.add(
        User(
          id=str(uuid4()),
          name="Admin",
          email="admin@jeystarbakery.com",
          password_hash=hash_password("admin123"),
          role="admin",
        ),
      )
      db.commit()


@app.post("/auth/register")
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
  email = payload.email.lower().strip()
  exists = db.query(User).filter(User.email == email).first()
  if exists:
    raise HTTPException(status_code=400, detail="Email already registered.")

  user = User(
    id=str(uuid4()),
    name=payload.name.strip(),
    email=email,
    password_hash=hash_password(payload.password.strip()),
    role="customer",
  )
  db.add(user)
  db.commit()
  db.refresh(user)

  token = create_access_token(user.id)
  return AuthResponse(
    access_token=token,
    token_type="bearer",
    user=UserPublic(id=user.id, name=user.name, email=user.email, role=user.role),
  )


@app.post("/auth/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
  user = db.query(User).filter(User.email == payload.email.lower().strip()).first()
  if not user or not verify_password(payload.password.strip(), user.password_hash):
    raise HTTPException(status_code=401, detail="Invalid email or password.")

  token = create_access_token(user.id)
  return AuthResponse(
    access_token=token,
    token_type="bearer",
    user=UserPublic(id=user.id, name=user.name, email=user.email, role=user.role),
  )


@app.get("/auth/me")
def me(user: User = Depends(get_current_user)):
  return {"user": UserPublic(id=user.id, name=user.name, email=user.email, role=user.role)}


@app.get("/cakes")
def list_cakes(db: Session = Depends(get_db)):
  cakes = db.query(Cake).order_by(Cake.created_at.desc()).all()
  payload = [
    {
      "id": cake.id,
      "name": cake.name,
      "category": cake.category,
      "image": cake.image,
      "gallery": cake.gallery or [],
      "description": cake.description,
      "flavors": cake.flavors or [],
      "sizes": cake.sizes or [],
      "rating": cake.rating,
    }
    for cake in cakes
  ]
  return {"cakes": payload}


@app.post("/admin/cakes")
async def create_cake(
  name: str = Form(...),
  category: str = Form(...),
  description: str = Form(...),
  flavors: str = Form(...),
  gallery: str = Form(""),
  sizeLabel: str = Form(...),
  servings: str = Form(...),
  price: float = Form(...),
  rating: float = Form(4.5),
  imageUrl: str = Form(""),
  imageFile: UploadFile | None = File(None),
  _: User = Depends(require_admin),
  db: Session = Depends(get_db),
):
  image = imageUrl.strip()
  if imageFile and imageFile.filename:
    extension = imageFile.filename.split(".")[-1].lower()
    if extension not in {"png", "jpg", "jpeg", "webp"}:
      extension = "jpg"
    filename = f"cake-{uuid4().hex[:8]}.{extension}"
    output_path = upload_path / filename
    content = await imageFile.read()
    output_path.write_bytes(content)
    image = f"{settings.public_backend_url}/uploads/{filename}"

  if not image:
    raise HTTPException(status_code=400, detail="Provide image URL or image file.")

  cake = Cake(
    id=f"{normalize_name(name)}-{uuid4().hex[:6]}",
    name=name.strip(),
    category=category.strip(),
    image=image,
    gallery=[image, *parse_csv(gallery)],
    description=description.strip(),
    flavors=parse_csv(flavors),
    sizes=[{"label": sizeLabel.strip(), "servings": servings.strip(), "price": int(price)}],
    rating=max(1, min(5, rating)),
  )
  db.add(cake)
  db.commit()
  return {"message": "Cake added successfully."}


@app.post("/orders")
def create_order(
  payload: OrderCreateRequest,
  user: User = Depends(get_current_user),
  db: Session = Depends(get_db),
):
  order = Order(
    id=f"ord-{uuid4().hex[:8]}",
    user_id=user.id,
    customer_name=payload.customerName.strip(),
    customer_email=user.email,
    phone=payload.phone.strip(),
    delivery_date=payload.deliveryDate.strip(),
    location=payload.location.strip(),
    instructions=payload.instructions.strip(),
    payment_method="M-Pesa",
    items=payload.items,
    subtotal=payload.subtotal,
    delivery_fee=payload.deliveryFee,
    total=payload.total,
    status="pending",
  )
  db.add(order)
  db.commit()
  return {"orderId": order.id}


@app.get("/orders")
def get_orders(
  user: User = Depends(get_current_user),
  db: Session = Depends(get_db),
):
  query = db.query(Order).order_by(Order.created_at.desc())
  if user.role != "admin":
    query = query.filter(Order.user_id == user.id)
  return {"orders": [serialize_order(order) for order in query.all()]}


@app.get("/admin/stats")
def get_admin_stats(
  _: User = Depends(require_admin),
  db: Session = Depends(get_db),
):
  orders = db.query(Order).all()
  total_revenue = sum(order.total for order in orders if order.status != "cancelled")
  total_cakes_sold = sum(
    int(item.get("quantity", 0))
    for order in orders
    for item in (order.items or [])
  )
  pending_orders = sum(1 for order in orders if order.status == "pending")
  completed_orders = sum(1 for order in orders if order.status == "completed")
  unique_customers = len({order.customer_email.lower() for order in orders})

  return {
    "totalRevenue": total_revenue,
    "totalCakesSold": total_cakes_sold,
    "pendingOrders": pending_orders,
    "completedOrders": completed_orders,
    "totalOrders": len(orders),
    "uniqueCustomers": unique_customers,
  }
