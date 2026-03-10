from sqlalchemy import JSON, Column, DateTime, Float, ForeignKey, String, func
from sqlalchemy.orm import relationship

from app.database import Base


class User(Base):
  __tablename__ = "users"

  id = Column(String, primary_key=True)
  name = Column(String, nullable=False)
  email = Column(String, nullable=False, unique=True, index=True)
  password_hash = Column(String, nullable=False)
  role = Column(String, nullable=False, default="customer")
  created_at = Column(DateTime(timezone=True), nullable=False, server_default=func.now())

  orders = relationship("Order", back_populates="user", cascade="all, delete-orphan")


class Cake(Base):
  __tablename__ = "cakes"

  id = Column(String, primary_key=True)
  name = Column(String, nullable=False)
  category = Column(String, nullable=False)
  image = Column(String, nullable=False)
  gallery = Column(JSON, nullable=False, default=list)
  description = Column(String, nullable=False)
  flavors = Column(JSON, nullable=False, default=list)
  sizes = Column(JSON, nullable=False, default=list)
  rating = Column(Float, nullable=False, default=4.5)
  created_at = Column(DateTime(timezone=True), nullable=False, server_default=func.now())


class Order(Base):
  __tablename__ = "orders"

  id = Column(String, primary_key=True)
  user_id = Column(String, ForeignKey("users.id"), nullable=False, index=True)
  customer_name = Column(String, nullable=False)
  customer_email = Column(String, nullable=False)
  phone = Column(String, nullable=False)
  delivery_date = Column(String, nullable=False)
  location = Column(String, nullable=False)
  instructions = Column(String, nullable=False, default="")
  payment_method = Column(String, nullable=False, default="M-Pesa")
  items = Column(JSON, nullable=False, default=list)
  subtotal = Column(Float, nullable=False, default=0)
  delivery_fee = Column(Float, nullable=False, default=0)
  total = Column(Float, nullable=False, default=0)
  status = Column(String, nullable=False, default="pending")
  created_at = Column(DateTime(timezone=True), nullable=False, server_default=func.now())

  user = relationship("User", back_populates="orders")
