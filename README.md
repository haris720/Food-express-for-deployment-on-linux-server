# FoodExpress 🍔

A full-stack food delivery web app (like Foodpanda / UberEats) with a React frontend, a Python (FastAPI) backend, and a SQLite database.

## Structure

```
app/
├── frontend/   React (Vite) single-page app
├── backend/    Python FastAPI REST API
└── database/   SQLite database file lives here (auto-created)
```

## Features

- User registration & login (JWT authentication)
- Browse restaurants, search, and filter by cuisine
- Restaurant detail pages with categorized menus, prices, ratings, delivery info
- Cart (single-restaurant cart with quantity controls, minimum-order enforcement)
- Checkout with delivery address & payment method selection
- Order placement, order history, and order status tracking
- User profile management

## Backend setup (Python / FastAPI / SQLite)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Seed the database with sample restaurants & menus
python seed.py

# Run the API (http://localhost:8000)
uvicorn app.main:app --reload
```

API docs available at `http://localhost:8000/docs`.

The SQLite database file is created automatically at `database/food_delivery.db`.

## Frontend setup (React / Vite)

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://127.0.0.1:8000`, so make sure the backend is running first.

## Tech stack

- **Frontend:** React 18, React Router, Axios, Vite
- **Backend:** FastAPI, SQLAlchemy, python-jose (JWT), passlib (bcrypt)
- **Database:** SQLite
