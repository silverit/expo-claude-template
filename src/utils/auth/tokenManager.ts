// utils/auth/tokenManager.js
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "utils/supabase/client";
import * as Sentry from "@sentry/react-native";

const TOKEN_KEY = "supabase_token";
const REFRESH_KEY = "supabase_refresh_token";

class TokenManager {
  private token: string | null;
  private refreshToken: string | null;
  private isRefreshing: boolean;

  constructor() {
    this.token = null;
    this.refreshToken = null;
    this.isRefreshing = false;
  }
  private base64urlDecode(str: string): string {
    // Chuyển base64url sang base64 standard
    let base64 = str.replace(/-/g, "+").replace(/_/g, "/");

    // Thêm padding nếu cần
    const pad = base64.length % 4;
    if (pad) {
      if (pad === 1) {
        throw new Error("Invalid base64url string");
      }
      base64 += new Array(5 - pad).join("=");
    }

    return base64;
  }
  // 1. Lưu token vào local storage
  async saveTokens(accessToken: string, refreshToken: string) {
    try {
      this.token = accessToken;
      this.refreshToken = refreshToken;

      await AsyncStorage.setItem(TOKEN_KEY, accessToken);
      await AsyncStorage.setItem(REFRESH_KEY, refreshToken);

      console.log("✅ Tokens saved to storage");
    } catch (error) {
      console.error("❌ Error saving tokens:", error);
      Sentry.captureException(error);
    }
  }

  // 2. Lấy token từ local storage
  async getStoredTokens() {
    try {
      const accessToken = await AsyncStorage.getItem(TOKEN_KEY);
      const refreshToken = await AsyncStorage.getItem(REFRESH_KEY);

      this.token = accessToken;
      this.refreshToken = refreshToken;

      return { accessToken, refreshToken };
    } catch (error) {
      console.error("❌ Error getting stored tokens:", error);
      Sentry.captureException(error);
      return { accessToken: null, refreshToken: null };
    }
  }

  // 3. Kiểm tra token có hết hạn không
  isTokenExpired(token: string) {
    if (!token) return true;

    try {
      const parts = token.split(".");
      if (parts.length !== 3) {
        console.error("❌ Invalid JWT format");
        return true;
      }
      // Decode base64url
      const base64 = this.base64urlDecode(parts[1]);
      // const payload = JSON.parse(atob(token.split(".")[1]));
      const payload = JSON.parse(atob(base64));

      const now = Math.floor(Date.now() / 1000);
      // Hết hạn hoặc sắp hết hạn (5 phút)
      return payload.exp <= now + 300;
    } catch (error) {
      console.error("❌ Error checking token expiry:", error);
      Sentry.captureException(error);
      return true;
    }
  }

  // 4. Refresh token khi hết hạn
  async refreshAccessToken() {
    if (this.isRefreshing) {
      // Đang refresh, đợi kết quả
      while (this.isRefreshing) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      return this.token;
    }

    this.isRefreshing = true;

    try {
      console.log("🔄 Refreshing access token...");

      const { data, error } = await supabase.auth.refreshSession({
        refresh_token: this.refreshToken || "",
      });

      if (error) {
        throw error;
      }

      const { access_token, refresh_token } = data?.session || {};

      // Lưu tokens mới
      await this.saveTokens(access_token || "", refresh_token || "");

      console.log("✅ Token refreshed successfully");
      return access_token;
    } catch (error) {
      console.error("❌ Token refresh failed:", error);

      // Clear tokens nếu refresh fail
      Sentry.captureException(error);
      await this.clearTokens();
      throw error;
    } finally {
      this.isRefreshing = false;
    }
  }

  // 5. Lấy token hợp lệ (auto refresh nếu cần)
  async getValidToken() {
    // Lấy token từ storage nếu chưa có trong memory
    if (!this.token) {
      const { accessToken } = await this.getStoredTokens();
      this.token = accessToken;
    }

    // Nếu không có token hoặc đã hết hạn
    if (!this.token || this.isTokenExpired(this.token)) {
      if (this.refreshToken) {
        try {
          console.log("🪫 token exired, refreshAccessToken");
          return await this.refreshAccessToken();
        } catch (error) {
          console.error("❌ Auto refresh failed:", error);
          return null;
        }
      } else {
        console.log("❌ No refresh token available");
        return null;
      }
    }

    return this.token;
  }

  // 6. Decode JWT để lấy user info
  decodeToken(token = null) {
    const tokenToUse = token || this.token;
    if (!tokenToUse) return null;

    try {
      const payload = JSON.parse(atob(tokenToUse.split(".")[1]));
      console.log("🔥 payload", payload);
      return {
        userId: payload.sub,
        profile: payload.profile,
        expiresAt: new Date(payload.exp * 1000),
        issuedAt: new Date(payload.iat * 1000),
      };
    } catch (error) {
      console.error("❌ Error decoding token:", error);
      Sentry.captureException(error);
      return null;
    }
  }

  // 7. Clear tokens (logout)
  async clearTokens() {
    try {
      this.token = null;
      this.refreshToken = null;

      await AsyncStorage.removeItem(TOKEN_KEY);
      await AsyncStorage.removeItem(REFRESH_KEY);
      const allKeys = await AsyncStorage.getAllKeys();
      const authKeys = allKeys.filter(
        (key) =>
          key.startsWith("supabase_") ||
          key.startsWith("sb-") || // ✅ Key của Supabase
          key.includes("@app")
      );

      console.log("🗑️ Clearing keys:", authKeys);

      // ✅ Xóa tất cả auth keys
      await AsyncStorage.multiRemove(authKeys);
      console.log("✅ Tokens cleared");
    } catch (error) {
      console.error("❌ Error clearing tokens:", error);
      Sentry.captureException(error);
    }
  }

  // 8. Login và lưu tokens
  async handleLogin(session: any) {
    if (!session) {
      throw new Error("No session provided");
    }

    const { access_token, refresh_token } = session;

    // Lưu tokens
    await this.saveTokens(access_token, refresh_token);

    // Decode để lấy user info
    const userInfo = this.decodeToken(access_token);

    console.log("✅ Login successful:", userInfo);
    return userInfo;
  }
}

// Export singleton instance
const tokenManager = new TokenManager();
export default tokenManager;
