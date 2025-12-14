import React, { createContext, useContext, ReactNode } from "react";
import { IAppContext, IAppProps } from "types/provider/Page";

export const AppContext = createContext<IAppContext>({
  isSSR: false,
});

interface TypeUseAppContext {
  (): IAppContext;
}

const AppProvider = ({ children, ...props }: IAppProps): ReactNode => {
  const appService = {};
  return (
    <AppContext.Provider value={{ appService }}>{children}</AppContext.Provider>
  );
};
export const useAppContext: TypeUseAppContext = () => {
  return useContext(AppContext);
};
export default AppProvider;
