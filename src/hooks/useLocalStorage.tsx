import React from "react";

import { isEmpty, isFunction } from "utils/lodash";
import AsyncStorage from "@react-native-async-storage/async-storage";

type StorageItem<T> = {
  value: T;
  expireAt?: number;
};

type UseLocalStorageHook<T> = [
  T,
  (value: T, expireInHours?: number) => void,
  loading: boolean,
  clearItem?: () => void
];

type UseLocalStorageFunction = <T>(
  key: string,
  defVal: T,
  log?: boolean
) => UseLocalStorageHook<T>;

export const VERSION = "v1.2";
const VERSION_KEY = "@candieu::version_storage";

export const cleanOldVersionStorage = async () => {
  try {
    const storedVersion = await AsyncStorage.getItem(VERSION_KEY);

    // Chỉ clean khi version thay đổi
    if (storedVersion && storedVersion === VERSION) {
      console.log(`✓ Storage version is up to date: ${VERSION}`);
      return;
    }

    console.log(
      `🧹 Cleaning old storage. Old: ${
        storedVersion || "none"
      }, New: ${VERSION}`
    );

    // Lấy tất cả keys
    const allKeys = await AsyncStorage.getAllKeys();

    // Lọc ra các keys cần XÓA:
    // - Xóa TẤT CẢ keys có pattern ::v{number}
    // - NHƯNG KHÔNG xóa keys có suffix ::version hiện tại
    // - Giữ lại VERSION_KEY
    const keysToRemove = allKeys.filter((key) => {
      // Giữ lại VERSION_KEY
      if (key === VERSION_KEY) return false;

      // Regex để match pattern ::v{number}.{number}
      // Ví dụ: ::v1.0, ::v1.1, ::v2.0, etc.
      const versionPattern = /::(v\d+\.\d+)$/;
      const match = key.match(versionPattern);

      if (match) {
        const keyVersion = match[1]; // v1.0, v1.1, v1.2, etc.
        // Xóa nếu KHÔNG phải version hiện tại
        return keyVersion !== VERSION;
      }

      // Xóa cả keys không có version suffix (data cũ)
      // Ví dụ: @lookme::categories (không có ::v1.0)
      return true;
    });

    if (keysToRemove.length > 0) {
      await AsyncStorage.multiRemove(keysToRemove);
      console.log(`✅ Removed ${keysToRemove.length} old storage items`);

      if (__DEV__) {
        console.log("🗑️ Removed keys:", keysToRemove);
      }
    }

    // Cập nhật version mới
    await AsyncStorage.setItem(VERSION_KEY, VERSION);
    console.log(`✅ Updated to version ${VERSION}`);
  } catch (error) {
    console.error("❌ Error cleaning old storage:", error);
  }
};
export const debugStorage = async () => {
  try {
    const allKeys = await AsyncStorage.getAllKeys();
    console.log("📦 All storage keys:", allKeys);

    const allData = await AsyncStorage.multiGet(allKeys);
    console.log("allData", allData);
    const formattedData = allData.map(([key, value]) => {
      return {
        key,
        value: value
          ? (() => {
              try {
                return JSON.parse(value);
              } catch (e) {
                return value; // Return raw value if JSON parse fails
              }
            })()
          : null,
      };
    });
    console.log("📦 All storage data:", formattedData);

    return formattedData;
  } catch (error) {
    console.error("Error debugging storage:", error);
  }
};

const useLocalStorage: UseLocalStorageFunction = (key, defVal, log = false) => {
  const _key = `${key}::${VERSION}`;
  const [value, $value] = React.useState(defVal);
  const [loading, $loading] = React.useState(true);
  const getStorageValue = React.useCallback(async () => {
    try {
      const str = await AsyncStorage.getItem(_key);
      if (!str) {
        return defVal;
      }
      const parsed: StorageItem<any> = JSON.parse(str);
      if (log) {
        console.log("parsed", parsed);
      }
      if (parsed.expireAt && Date.now() > parsed.expireAt) {
        await AsyncStorage.removeItem(_key);

        return defVal;
      }
      // Trả về giá trị (có thể là function)
      const itemVal = isFunction(parsed.value) ? parsed.value() : parsed.value;
      return itemVal === null ? defVal : itemVal;
    } catch (error) {
      console.log({ "@useLocalStorage:": error });
      return defVal;
    }
  }, [_key, defVal]);
  React.useEffect(() => {
    getStorageValue().then((itemVal) => {
      $value(itemVal);
      $loading(false);
    });
  }, []);
  // Hàm set value với expire time
  const setValue = React.useCallback(
    async (newValue: any, expireInHours?: number) => {
      try {
        const storageItem: StorageItem<any> = {
          value: newValue,
        };

        // Nếu có expire time, convert từ giờ sang milliseconds
        if (expireInHours && expireInHours > 0) {
          storageItem.expireAt = Date.now() + expireInHours * 60 * 60 * 1000;
        }
        if (log) {
          console.log("setValue", newValue, expireInHours);
        }
        await AsyncStorage.setItem(_key, JSON.stringify(storageItem));
        $value(newValue);
      } catch (err) {
        console.log({ "@useLocalStorage setItem error:": err });
      }
    },
    [_key]
  );
  // Hàm xóa item khỏi storage
  const clearItem = React.useCallback(async () => {
    try {
      await AsyncStorage.removeItem(_key);
      $value(defVal);
    } catch (err) {
      console.log({ "@useLocalStorage removeItem error:": err });
    }
  }, [_key, defVal]);

  return [value, setValue, loading, clearItem];
};
export default useLocalStorage;
