import { ReactNode } from "react";

export interface IAppContext {
  isSSR?: boolean;

  [key: string]: any;
}
export interface IAppProps {
  children: ReactNode;
  pageContext: object;
  [key: string]: any;
}
