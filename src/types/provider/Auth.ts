import { ReactNode } from "react";
import { TypeUserModel } from "types/model/User";

export interface TypeAuthService {
  loginWithEmailPassword: (opts: { email: string; password: string }) => any;
  logout: () => any;
  [key: string]: any;
}

export interface AppAuthContext {
  authService: TypeAuthService;
  user?: TypeUserModel | null;
  currentUser?: TypeUserModel | null;
  isAuthenticated: boolean;
  [key: string]: any;
}

export interface AppAuthProps {
  children: ReactNode;
  [key: string]: any;
}
