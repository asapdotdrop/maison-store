import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "./products";

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

interface StoreState {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string, size: string, color: string) => void;
  updateQuantity: (id: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cartItems: [],
      cartCount: 0,
      cartTotal: 0,

      addToCart: (item) => {
        const items = get().cartItems;
        const existing = items.find(
          (i) =>
            i.id === item.id &&
            i.selectedSize === item.selectedSize &&
            i.selectedColor === item.selectedColor
        );
        const updated = existing
          ? items.map((i) =>
              i.id === item.id &&
              i.selectedSize === item.selectedSize &&
              i.selectedColor === item.selectedColor
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
          : [...items, item];
        set({
          cartItems: updated,
          cartCount: updated.reduce((s, i) => s + i.quantity, 0),
          cartTotal: updated.reduce((s, i) => s + i.price * i.quantity, 0),
        });
      },

      removeFromCart: (id, size, color) => {
        const updated = get().cartItems.filter(
          (i) => !(i.id === id && i.selectedSize === size && i.selectedColor === color)
        );
        set({
          cartItems: updated,
          cartCount: updated.reduce((s, i) => s + i.quantity, 0),
          cartTotal: updated.reduce((s, i) => s + i.price * i.quantity, 0),
        });
      },

      updateQuantity: (id, size, color, quantity) => {
        if (quantity < 1) {
          get().removeFromCart(id, size, color);
          return;
        }
        const updated = get().cartItems.map((i) =>
          i.id === id && i.selectedSize === size && i.selectedColor === color
            ? { ...i, quantity }
            : i
        );
        set({
          cartItems: updated,
          cartCount: updated.reduce((s, i) => s + i.quantity, 0),
          cartTotal: updated.reduce((s, i) => s + i.price * i.quantity, 0),
        });
      },

      clearCart: () => set({ cartItems: [], cartCount: 0, cartTotal: 0 }),
    }),
    {
      name: "maison-cart",
      partialize: (state) => ({ cartItems: state.cartItems }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.cartCount = state.cartItems.reduce((s, i) => s + i.quantity, 0);
          state.cartTotal = state.cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
        }
      },
    }
  )
);
