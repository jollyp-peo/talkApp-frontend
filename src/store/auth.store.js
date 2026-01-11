import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,

  login: (user, token) =>
    set({
      user,
      accessToken: token,
      isAuthenticated: true,
    }),

  setAccessToken: (token) =>
    set({ accessToken: token, isAuthenticated: true }),

  logout: async () => {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    set({ user: null, accessToken: null, isAuthenticated: false });
  },
}));

export default useAuthStore;