import React, { createContext, useContext, ReactNode } from "react";
import { AppRouteContext, AppRouteProps } from "types/provider/Route";
import useRoute from "hooks/useExpoRoute";
import routeStore from "utils/routeStore";
import { useLocalSearchParams } from "expo-router";
export const RouteContext = createContext<AppRouteContext>({});
export { useLocalSearchParams };
interface TypeUseRouteContext {
  (): AppRouteContext;
}

routeStore.addRule("review", {});

const RouteProvider = ({ children, ...props }: AppRouteProps): ReactNode => {
  const router = useRoute();

  return (
    <RouteContext.Provider value={{ router, routeStore }}>
      {children}
    </RouteContext.Provider>
  );
};
export const useRouteContext: TypeUseRouteContext = () => {
  return useContext(RouteContext);
};
export default RouteProvider;
