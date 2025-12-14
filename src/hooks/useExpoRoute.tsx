import { router as expoRouter } from "expo-router";
import { isEmpty, isString, isObject } from "utils/lodash";
import routeStore from "utils/routeStore";

const useRoute = () => {
  const router = {
    ...expoRouter,
    push: (pathname: any, params?: { [key: string]: any }) => {
      if (isEmpty(params)) {
        expoRouter.push({ pathname });
      } else {
        let _params = params;
        routeStore.resetRedirect();
        if (!isEmpty(params.redirect)) {
          const { redirect, ...rest } = params;
          if (isString(redirect)) {
            routeStore.setRedirect({ pathname: redirect });
          } else if (isObject(redirect)) {
            routeStore.setRedirect(redirect);
          }
          _params = rest;
        }
        routeStore.setParams(_params);
        // console.log("push", pathname, _params);
        expoRouter.push({ pathname, params: _params });
      }
    },
    replace: (pathname: any, params?: { [key: string]: any }) => {
      if (isEmpty(params)) {
        expoRouter.replace({ pathname });
      } else {
        let _params = params;
        routeStore.resetRedirect();
        if (!isEmpty(params.redirect)) {
          const { redirect, ...rest } = params;
          if (isString(redirect)) {
            routeStore.setRedirect({ pathname: redirect });
          } else if (isObject(redirect)) {
            routeStore.setRedirect(redirect);
          }
          _params = rest;
        }
        routeStore.setParams(_params);
        expoRouter.replace({ pathname, params: _params });
      }
    },
  };
  return router;
};
export default useRoute;
