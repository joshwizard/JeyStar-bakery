import os


class Settings:
  database_url: str = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg2://postgres:postgres@localhost:5432/bakery_db",
  )
  jwt_secret: str = os.getenv("JWT_SECRET", "change-this-secret")
  jwt_algorithm: str = "HS256"
  access_token_expiry_minutes: int = int(
    os.getenv("ACCESS_TOKEN_EXPIRY_MINUTES", "10080"),
  )
  cors_origins: list[str] = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
  ]
  public_backend_url: str = os.getenv("PUBLIC_BACKEND_URL", "http://localhost:8000")
  upload_directory: str = os.getenv("UPLOAD_DIRECTORY", "backend/uploads")


settings = Settings()
