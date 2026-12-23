import React, { createContext, useContext, useEffect, useState } from 'react';

const WISHLIST_KEY = 'cr.xmas.wishlist.v1';
const CART_KEY = 'cr.xmas.cart.v1';

const StoreContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_KEY, []));
  const [cart, setCart] = useState(() => readStorage(CART_KEY, []));

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  const addToCart = (product, packKg, qty = 1) => {
    const kg = Number(packKg || product.packKg);
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.id === product.id && item.kg === kg);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          kg,
          qty,
        },
      ];
    });
  };

  const updateCartQty = (id, kg, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => !(item.id === id && item.kg === kg)));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id && item.kg === kg ? { ...item, qty } : item))
    );
  };

  const removeFromCart = (id, kg) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.kg === kg)));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const wishlistCount = wishlist.length;

  return (
    <StoreContext.Provider
      value={{
        wishlist,
        cart,
        cartCount,
        wishlistCount,
        toggleWishlist,
        isWishlisted,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
