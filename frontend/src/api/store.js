import { create } from "zustand";
import axios from "axios";

export const useStore = create((set) => ({
  token: localStorage.getItem("token"),
  events: [],
  fetchEvents: async () => {
    const res = await axios.get("http://localhost:5000/api/events");
    set({ events: res.data });
  },
  login: (token) => {
    localStorage.setItem("token", token);
    set({ token });
  }
}));
