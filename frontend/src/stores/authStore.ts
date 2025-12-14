import { create } from "zustand";
import { persist } from "zustand/middleware";

export type userType = {
  id: string;
  fullname: string;
  email: string;
  cvUrl?: string;
};

interface AuthState {
  user: userType | null;
  isAuthenticated: boolean;
  setUser: (user: userType) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user: userType) => set(() => ({ user, isAuthenticated: true })),
      logout: () => set(() => ({ user: null, isAuthenticated: false })),
    }),
    {
      name: "auth-storage",
    }
  )
);
