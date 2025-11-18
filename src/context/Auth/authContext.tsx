import { createContext, ReactNode, useContext } from "react";
import { IAuthContext } from "./types";
import useAuthContextHook from "./useAuthContextHook";

const AuthContext = createContext<IAuthContext | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, signIn, signOut } = useAuthContextHook();
  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) throw Error("Falha ao iniciar provedor");
  return context;
};
