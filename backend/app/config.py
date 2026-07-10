import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATABASE_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "database"))
os.makedirs(DATABASE_DIR, exist_ok=True)
DATABASE_PATH = os.path.join(DATABASE_DIR, "food_delivery.db")
DATABASE_URL = f"sqlite:///{DATABASE_PATH}"

SECRET_KEY = os.environ.get("SECRET_KEY", "dev-secret-key-change-in-production-9f8c7b6a5d4e3f2a1b")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days
