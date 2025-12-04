import React, { createContext, useContext, useState, useEffect } from "react";
const Ctx = createContext();
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const raw = sessionStorage.getItem("cf_cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    sessionStorage.setItem("cf_cart", JSON.stringify(cart));
  }, [cart]);
  const add = (item) => {
    setCart((c) => {
      const found = c.find((x) => x.id === item.id && x.size === item.size);
      if (found) {
        return c.map((x) =>
          x.id === item.id && x.size === item.size ? { ...x, qty: x.qty + item.qty } : x
        );
      } else {
        return [...c, item];
      }
    });
  };
  const remove = (id, size) => {
    setCart((c) => c.filter((x) => !(x.id === id && x.size === size)));
  };
  const clear = () => setCart([]);
  return <Ctx.Provider value={{ cart, add, remove, clear }}>{children}</Ctx.Provider>;
}
export function useCart() {
  return useContext(Ctx);
}
