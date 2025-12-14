import { assign, get, castArray, has } from "utils/lodash";
const oneOf = (data: any, options: any, def?: any) => {
  const arrOpts = castArray(options);
  for (const opt of arrOpts) {
    if (has(data, opt)) {
      return get(data, opt);
    }
  }
  return def;
};
const _localConfig = {
  WEB_CLIENT_ID: process.env.EXPO_PUBLIC_WEB_CLIENT_ID,
  ANDROID_CLIENT_ID: process.env.EXPO_PUBLIC_ANDROID_CLIENT_ID,
  IOS_CLIENT_ID: process.env.EXPO_PUBLIC_IOS_CLIENT_ID,
};
const configProvider = {
  get: (path: any) => {
    const config = process.env;
    return (
      get(_localConfig, path) || oneOf(config, [path, `EXPO_PUBLIC_${path}`])
    );
  },
  set: (config: any) => {
    assign(_localConfig, config);
  },
};
export default configProvider;
