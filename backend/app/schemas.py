from datetime import datetime

from pydantic import BaseModel, EmailStr


class UserPublic(BaseModel):
  id: str
  name: str
  email: EmailStr
  role: str


class RegisterRequest(BaseModel):
  name: str
  email: EmailStr
  password: str


class LoginRequest(BaseModel):
  email: EmailStr
  password: str


class AuthResponse(BaseModel):
  access_token: str
  token_type: str
  user: UserPublic


class CakeOut(BaseModel):
  id: str
  name: str
  category: str
  image: str
  gallery: list[str]
  description: str
  flavors: list[str]
  sizes: list[dict]
  rating: float


class OrderCreateRequest(BaseModel):
  customerName: str
  phone: str
  deliveryDate: str
  location: str
  instructions: str = ""
  items: list[dict]
  subtotal: float
  deliveryFee: float
  total: float


class OrderOut(BaseModel):
  id: str
  userId: str
  customerName: str
  customerEmail: str
  phone: str
  deliveryDate: str
  location: str
  instructions: str
  paymentMethod: str
  items: list[dict]
  subtotal: float
  deliveryFee: float
  total: float
  status: str
  createdAt: datetime
