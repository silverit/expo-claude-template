import { ReactNode } from "react";

export interface TypeRouteService {}
export interface AppRouteContext {
  // pageService: TypeRouteService;
  [key: string]: any;
}
export interface AppRouteProps {
  children: ReactNode;
  [key: string]: any;
}
