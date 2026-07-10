"""Seed the SQLite database with sample restaurants and menu items.

Run with:  python seed.py
Safe to re-run — it wipes and recreates restaurant/menu data only.
"""
from app.database import Base, engine, SessionLocal
from app import models

Base.metadata.create_all(bind=engine)

db = SessionLocal()

RESTAURANTS = [
    {
        "name": "Bella Italia",
        "cuisine": "Italian",
        "description": "Authentic wood-fired pizzas and handmade pasta from Naples.",
        "image_emoji": "🍕",
        "banner_color": "#E4572E",
        "location": "12 Market Street, Downtown",
        "rating": 4.7,
        "delivery_time_minutes": 25,
        "delivery_fee": 2.49,
        "min_order": 10.0,
        "is_featured": True,
        "menu": [
            ("Margherita Pizza", "Tomato, fresh mozzarella, basil", 9.99, "Pizza", "🍕", True, True),
            ("Pepperoni Pizza", "Loaded with spicy pepperoni", 11.99, "Pizza", "🍕", False, True),
            ("Truffle Mushroom Pizza", "Wild mushrooms, truffle oil, parmesan", 14.49, "Pizza", "🍄", True, False),
            ("Spaghetti Carbonara", "Egg, pancetta, pecorino, black pepper", 12.99, "Pasta", "🍝", False, True),
            ("Fettuccine Alfredo", "Creamy parmesan sauce", 11.49, "Pasta", "🍝", True, False),
            ("Lasagna Bolognese", "Slow-cooked beef ragu, béchamel", 13.99, "Pasta", "🍝", False, False),
            ("Caprese Salad", "Tomato, mozzarella, basil, olive oil", 7.99, "Starters", "🥗", True, False),
            ("Garlic Bread", "Toasted with herb butter", 4.99, "Starters", "🥖", True, False),
            ("Tiramisu", "Classic coffee-soaked mascarpone dessert", 6.49, "Dessert", "🍰", True, True),
        ],
    },
    {
        "name": "Golden Dragon",
        "cuisine": "Chinese",
        "description": "Traditional Cantonese and Sichuan dishes made fresh daily.",
        "image_emoji": "🥡",
        "banner_color": "#C1272D",
        "location": "88 Lantern Road, Chinatown",
        "rating": 4.5,
        "delivery_time_minutes": 35,
        "delivery_fee": 1.99,
        "min_order": 12.0,
        "is_featured": True,
        "menu": [
            ("Kung Pao Chicken", "Peanuts, chili, Sichuan peppercorn", 10.99, "Main", "🍗", False, True),
            ("Sweet & Sour Pork", "Crispy pork, pineapple, bell pepper", 11.49, "Main", "🍖", False, True),
            ("Mapo Tofu", "Silky tofu in spicy bean sauce", 9.49, "Main", "🌶️", True, False),
            ("Beef Chow Mein", "Stir-fried noodles, beef, vegetables", 10.49, "Noodles", "🍜", False, True),
            ("Vegetable Fried Rice", "Wok-fried rice, egg, mixed vegetables", 8.49, "Rice", "🍚", True, False),
            ("Spring Rolls (4pc)", "Crispy vegetable spring rolls", 5.99, "Starters", "🥟", True, False),
            ("Hot & Sour Soup", "Tofu, mushroom, bamboo shoot", 4.99, "Starters", "🍲", True, False),
            ("Fortune Cookies (3pc)", "A sweet ending with a message", 2.49, "Dessert", "🥠", True, False),
        ],
    },
    {
        "name": "Taco Fiesta",
        "cuisine": "Mexican",
        "description": "Street-style tacos, burritos and fresh guacamole.",
        "image_emoji": "🌮",
        "banner_color": "#F2A007",
        "location": "45 Sunset Avenue, Riverside",
        "rating": 4.6,
        "delivery_time_minutes": 20,
        "delivery_fee": 2.99,
        "min_order": 8.0,
        "is_featured": False,
        "menu": [
            ("Carne Asada Tacos (3pc)", "Grilled steak, onion, cilantro", 9.99, "Tacos", "🌮", False, True),
            ("Al Pastor Tacos (3pc)", "Marinated pork, pineapple", 9.49, "Tacos", "🌮", False, True),
            ("Veggie Burrito", "Beans, rice, peppers, guacamole", 8.99, "Burritos", "🌯", True, False),
            ("Chicken Burrito Bowl", "Grilled chicken, rice, black beans", 10.49, "Bowls", "🥙", False, True),
            ("Loaded Nachos", "Cheese, jalapeños, pico de gallo, sour cream", 8.49, "Starters", "🧀", True, False),
            ("Guacamole & Chips", "Fresh avocado, lime, cilantro", 5.99, "Starters", "🥑", True, False),
            ("Churros", "Cinnamon sugar, chocolate dip", 4.99, "Dessert", "🍩", True, False),
        ],
    },
    {
        "name": "Spice Route",
        "cuisine": "Indian",
        "description": "Rich curries and tandoori classics from across India.",
        "image_emoji": "🍛",
        "banner_color": "#8E1600",
        "location": "9 Curry Lane, Eastside",
        "rating": 4.8,
        "delivery_time_minutes": 40,
        "delivery_fee": 1.49,
        "min_order": 15.0,
        "is_featured": True,
        "menu": [
            ("Butter Chicken", "Creamy tomato curry with tandoori chicken", 12.99, "Curry", "🍛", False, True),
            ("Paneer Tikka Masala", "Grilled paneer in spiced tomato gravy", 11.49, "Curry", "🧀", True, True),
            ("Lamb Rogan Josh", "Slow-cooked lamb in aromatic spices", 14.49, "Curry", "🍖", False, False),
            ("Chana Masala", "Chickpeas in spiced onion-tomato masala", 9.49, "Curry", "🫘", True, False),
            ("Garlic Naan", "Fresh baked flatbread with garlic butter", 3.49, "Breads", "🫓", True, True),
            ("Vegetable Biryani", "Fragrant basmati rice with spiced vegetables", 10.99, "Rice", "🍚", True, False),
            ("Samosas (2pc)", "Crispy pastry with spiced potato filling", 4.49, "Starters", "🥟", True, False),
            ("Gulab Jamun (2pc)", "Sweet milk dumplings in rose syrup", 4.99, "Dessert", "🍮", True, False),
        ],
    },
    {
        "name": "Burger Barn",
        "cuisine": "American",
        "description": "Juicy flame-grilled burgers and crispy fries.",
        "image_emoji": "🍔",
        "banner_color": "#2C3E50",
        "location": "301 Grill Street, Uptown",
        "rating": 4.4,
        "delivery_time_minutes": 22,
        "delivery_fee": 2.99,
        "min_order": 7.0,
        "is_featured": False,
        "menu": [
            ("Classic Cheeseburger", "Beef patty, cheddar, lettuce, tomato", 8.99, "Burgers", "🍔", False, True),
            ("BBQ Bacon Burger", "Smoky BBQ sauce, crispy bacon, onion rings", 10.49, "Burgers", "🍔", False, True),
            ("Mushroom Swiss Burger", "Sautéed mushrooms, swiss cheese", 9.99, "Burgers", "🍔", False, False),
            ("Veggie Burger", "Plant-based patty, avocado, sprouts", 9.49, "Burgers", "🥬", True, False),
            ("Loaded Fries", "Cheese sauce, bacon bits, scallions", 6.49, "Sides", "🍟", False, True),
            ("Onion Rings", "Beer-battered and crispy", 4.99, "Sides", "🧅", True, False),
            ("Chocolate Milkshake", "Rich and creamy, topped with whipped cream", 5.49, "Drinks", "🥤", True, False),
        ],
    },
    {
        "name": "Sakura Sushi",
        "cuisine": "Japanese",
        "description": "Fresh sushi, sashimi and ramen bowls.",
        "image_emoji": "🍣",
        "banner_color": "#1B4965",
        "location": "77 Cherry Blossom Way, Midtown",
        "rating": 4.9,
        "delivery_time_minutes": 30,
        "delivery_fee": 3.49,
        "min_order": 15.0,
        "is_featured": True,
        "menu": [
            ("California Roll (8pc)", "Crab, avocado, cucumber", 8.49, "Sushi", "🍣", False, True),
            ("Salmon Nigiri (4pc)", "Fresh salmon over seasoned rice", 9.99, "Sushi", "🍣", False, True),
            ("Spicy Tuna Roll (8pc)", "Tuna, spicy mayo, scallion", 9.49, "Sushi", "🍣", False, True),
            ("Dragon Roll (8pc)", "Eel, cucumber, avocado", 12.99, "Sushi", "🐉", False, False),
            ("Tonkotsu Ramen", "Rich pork broth, chashu, soft egg", 13.49, "Ramen", "🍜", False, True),
            ("Miso Ramen", "Miso broth, corn, scallion, bamboo shoot", 12.49, "Ramen", "🍜", True, False),
            ("Edamame", "Steamed and lightly salted soybeans", 4.49, "Starters", "🫛", True, False),
            ("Gyoza (6pc)", "Pan-fried pork dumplings", 6.99, "Starters", "🥟", False, False),
        ],
    },
    {
        "name": "Green Bowl Cafe",
        "cuisine": "Healthy",
        "description": "Fresh salads, grain bowls and cold-pressed juices.",
        "image_emoji": "🥗",
        "banner_color": "#2E7D32",
        "location": "18 Wellness Boulevard, Parkside",
        "rating": 4.6,
        "delivery_time_minutes": 18,
        "delivery_fee": 2.49,
        "min_order": 9.0,
        "is_featured": False,
        "menu": [
            ("Quinoa Power Bowl", "Quinoa, chickpeas, kale, tahini dressing", 10.99, "Bowls", "🥗", True, True),
            ("Grilled Chicken Cobb Salad", "Chicken, egg, bacon, avocado, blue cheese", 11.49, "Salads", "🥙", False, True),
            ("Falafel Wrap", "Crispy falafel, hummus, pickled veg", 9.49, "Wraps", "🌯", True, False),
            ("Acai Bowl", "Acai, granola, banana, berries", 9.99, "Bowls", "🍓", True, True),
            ("Green Detox Juice", "Spinach, apple, cucumber, ginger", 5.99, "Drinks", "🥤", True, False),
            ("Avocado Toast", "Sourdough, smashed avocado, chili flakes", 7.49, "Starters", "🥑", True, False),
        ],
    },
    {
        "name": "Istanbul Grill",
        "cuisine": "Turkish",
        "description": "Charcoal-grilled kebabs and Mediterranean mezze.",
        "image_emoji": "🥙",
        "banner_color": "#B23A48",
        "location": "56 Bosphorus Street, Old Town",
        "rating": 4.5,
        "delivery_time_minutes": 28,
        "delivery_fee": 2.29,
        "min_order": 10.0,
        "is_featured": False,
        "menu": [
            ("Chicken Adana Kebab", "Char-grilled spiced chicken skewers", 11.99, "Kebabs", "🍢", False, True),
            ("Lamb Shish Kebab", "Marinated lamb, grilled peppers", 13.49, "Kebabs", "🍢", False, True),
            ("Falafel Plate", "Falafel, hummus, tabbouleh, pita", 9.99, "Plates", "🧆", True, False),
            ("Lentil Soup", "Traditional red lentil soup with lemon", 4.49, "Starters", "🍲", True, False),
            ("Baklava (3pc)", "Layered pastry, pistachio, honey syrup", 5.49, "Dessert", "🍯", True, True),
            ("Turkish Tea", "Traditional black tea", 2.49, "Drinks", "🍵", True, False),
        ],
    },
]


def run():
    db.query(models.OrderItem).delete()
    db.query(models.Order).delete()
    db.query(models.MenuItem).delete()
    db.query(models.Restaurant).delete()
    db.commit()

    for r in RESTAURANTS:
        restaurant = models.Restaurant(
            name=r["name"],
            cuisine=r["cuisine"],
            description=r["description"],
            image_emoji=r["image_emoji"],
            banner_color=r["banner_color"],
            location=r["location"],
            rating=r["rating"],
            delivery_time_minutes=r["delivery_time_minutes"],
            delivery_fee=r["delivery_fee"],
            min_order=r["min_order"],
            is_featured=r["is_featured"],
        )
        db.add(restaurant)
        db.flush()

        for name, desc, price, category, emoji, veg, popular in r["menu"]:
            db.add(models.MenuItem(
                restaurant_id=restaurant.id,
                name=name,
                description=desc,
                price=price,
                category=category,
                image_emoji=emoji,
                is_vegetarian=veg,
                is_popular=popular,
            ))

    db.commit()
    print(f"Seeded {len(RESTAURANTS)} restaurants with menus.")


if __name__ == "__main__":
    run()
    db.close()
