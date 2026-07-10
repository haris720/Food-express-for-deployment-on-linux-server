import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "fe_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { restaurant: null, items: [] };
  } catch {
    return { restaurant: null, items: [] };
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addItem = (restaurant, menuItem) => {
    setCart((prev) => {
      if (prev.restaurant && prev.restaurant.id !== restaurant.id && prev.items.length > 0) {
        const confirmed = window.confirm(
          `Your cart has items from ${prev.restaurant.name}. Start a new order from ${restaurant.name} and clear the current cart?`
        );
        if (!confirmed) return prev;
        return {
          restaurant: { id: restaurant.id, name: restaurant.name, deliveryFee: restaurant.delivery_fee, minOrder: restaurant.min_order },
          items: [{ ...menuItem, quantity: 1 }],
        };
      }
      const existing = prev.items.find((i) => i.id === menuItem.id);
      const items = existing
        ? prev.items.map((i) => (i.id === menuItem.id ? { ...i, quantity: i.quantity + 1 } : i))
        : [...prev.items, { ...menuItem, quantity: 1 }];
      return {
        restaurant: { id: restaurant.id, name: restaurant.name, deliveryFee: restaurant.delivery_fee, minOrder: restaurant.min_order },
        items,
      };
    });
  };

  const updateQuantity = (menuItemId, quantity) => {
    setCart((prev) => {
      if (quantity <= 0) {
        const items = prev.items.filter((i) => i.id !== menuItemId);
        return { restaurant: items.length ? prev.restaurant : null, items };
      }
      return {
        ...prev,
        items: prev.items.map((i) => (i.id === menuItemId ? { ...i, quantity } : i)),
      };
    });
  };

  const removeItem = (menuItemId) => updateQuantity(menuItemId, 0);

  const clearCart = () => setCart({ restaurant: null, items: [] });

  const subtotal = useMemo(
    () => cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [cart.items]
  );

  const itemCount = useMemo(
    () => cart.items.reduce((sum, i) => sum + i.quantity, 0),
    [cart.items]
  );

  return (
    <CartContext.Provider
      value={{ cart, addItem, updateQuantity, removeItem, clearCart, subtotal, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
