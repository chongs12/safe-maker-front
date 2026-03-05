import { create } from "zustand";

interface AuthState {
  user: { id: string; name: string } | null;
  token: string | null;
  login: (name: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: (name) => set({ user: { id: `u_${name}`, name }, token: `token_${Date.now()}` }),
  logout: () => set({ user: null, token: null }),
}));
