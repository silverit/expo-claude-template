import useLocalStorage from "./useLocalStorage";
import {
  InputMethodType,
  DEFAULT_INPUT_METHOD,
} from "types/InputMethod";

const STORAGE_KEY = "@candieu::input_method_config";

export const useInputMethodConfig = () => {
  const [inputMethod, setInputMethod, loading] = useLocalStorage<InputMethodType>(
    STORAGE_KEY,
    DEFAULT_INPUT_METHOD,
    false
  );

  return {
    inputMethod,
    setInputMethod,
    loading,
  };
};

export default useInputMethodConfig;
