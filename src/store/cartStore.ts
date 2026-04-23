import { create } from "zustand";
import API from "../api/axios";

interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    // this describes one item in cart  
  };
}

interface CartState {
  cart: CartItem[];
  fetchCart: () => Promise<void>;
  addToCart: (productId: string) => Promise<void>;
  updateCart: (id: string, quantity: number) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
//   This defines everything your cart can do:
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],

  fetchCart: async () => {
    const res = await API.get("/cart");
    set({ cart: res.data });
  },

  addToCart: async (productId) => {
    await API.post("/cart", { productId, quantity: 1 });
    const res = await API.get("/cart");
    set({ cart: res.data });
  },

  updateCart: async (id, quantity) => {
    await API.patch(`/cart/${id}`, { quantity });
    const res = await API.get("/cart");
    set({ cart: res.data });
  },

  removeItem: async (id) => {
    await API.delete(`/cart/${id}`);
    const res = await API.get("/cart");
    set({ cart: res.data });
  },
  checkout: async () => {
  await API.post("/orders/checkout");
  const res = await API.get("/cart");
  set({ cart: res.data });
},
}));