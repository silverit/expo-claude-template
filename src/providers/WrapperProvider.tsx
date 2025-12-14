import React from "react";
import AppProvider from "./AppProvider";
import RouteProvider from "./RouteProvider";
import AuthProvider from "./AuthProvider";

import { AppWrapperProps } from "types/provider/Wrapper";

export default function Wrapper({ children, ...props }: AppWrapperProps) {
  const value = [RouteProvider, AuthProvider, AppProvider];
  return value.reduceRight((acc, Component: any) => {
    return React.createElement(Component, props, acc);
  }, children);
}
