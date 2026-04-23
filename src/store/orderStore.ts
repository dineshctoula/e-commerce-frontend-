import { create } from "zustand";
import API from "../api/axios";

interface OrderState {
  orders: any[];
  fetchOrders: () => Promise<void>;
}

export const useOrderStore = create<OrderState>((set) => ({
  orders: [],

  fetchOrders: async () => {
    const res = await API.get("/orders/my-orders");
    set({ orders: res.data });
  },
}));