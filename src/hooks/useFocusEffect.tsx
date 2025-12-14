import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
// import { castArray } from "utils/lodash";
export default function useFocusEffectCallback(
  callback: () => void,
  deps?: any
) {
  let dep = [];
  if (!!deps) {
    dep = deps;
  }
  return useFocusEffect(useCallback(callback, dep));
}
