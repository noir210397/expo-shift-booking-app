import React, { createContext, ReactNode, use } from "react";

type User = {
  sub: string;
  email: string;
  name: string;
  role: string;
};
type AuthContextType = {
  user: User | null;
};
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthProvider({ children }: { children: ReactNode }) {
  return (
    <AuthContext.Provider value={{ user: null }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = use(AuthContext);
  if (!context) throw new Error("no context found");
  return context;
}
