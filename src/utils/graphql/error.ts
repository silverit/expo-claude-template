import { isFunction } from "utils/lodash";

export const getErrorMessage = (
  error: any,
  defaultMessage: string,
  callback?: (code: string) => void
) => {
  const message = error?.message;
  console.log("message", message);
  if (message && message?.toLowerCase()?.includes("limit exceeded")) {
    return "Bạn đã vượt quá giới hạn cho phép.";
  }
  if (
    message &&
    message?.toLowerCase()?.includes("idx_customers_user_phone_unique")
  ) {
    if (!!isFunction(callback)) callback?.("user_phone_unique");
    return "Khách hàng đã tồn tại.";
  }
  return defaultMessage;
};
