import React, { createContext, useContext, ReactNode } from "react";
import {
  AppAuthContext,
  AppAuthProps,
  TypeAuthService,
} from "types/provider/Auth";
import useLocalStorage, { debugStorage } from "hooks/useLocalStorage";
import tokenManager from "utils/auth/tokenManager";
import supabase from "utils/supabase/client";
import { useRouter } from "expo-router";
import * as Sentry from "@sentry/react-native";
// import fcm from "utils/firebase/fcm";
import { Alert } from "react-native";

export const AuthContext = createContext<AppAuthContext>({
  authService: {
    loginWithEmailPassword: async (opts: { email: string; password: string }) =>
      null,
    logout: () => null,
    isAuthenticated: false,
    generateRedirectUrl: (opts: {
      path: string;
      params: object;
      options?: object;
    }) => "",
    getRedirectUrl: () => "",
    // onLoginRedirect: () => {},
  },
  isAuthenticated: false,
  user: null,
  currentUser: null,
});

const AuthProvider = ({ children, ...props }: AppAuthProps) => {
  const [user, $user] = React.useState(null);

  const router = useRouter();
  const [currentUser, $currentUser] = useLocalStorage(
    "@app::currentUser",
    null
  );
  const [userMembership, $userMembership] = React.useState(null);
  const [loadingAuth, $loadingAuth] = React.useState(true);
  const [isAuthenticated, $isAuthenticated] = React.useState(false);
  const [authToken, $authToken] = useLocalStorage("@app::authToken", "");
  const handler = {
    unAuthenticated: async () => {
      $isAuthenticated(false);
      $currentUser(null);
      $authToken("");
      $loadingAuth(false);
      await tokenManager.clearTokens();
    },
    authenticated: ({ userInfo, token }: { userInfo: any; token: string }) => {
      $isAuthenticated(true);
      $currentUser(userInfo);
      $authToken(token);
      $loadingAuth(false);
    },
  };
  // Khởi tạo auth state từ stored tokens
  React.useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Lấy token hợp lệ (auto refresh nếu cần)
        const validToken: any = await tokenManager.getValidToken();
        console.log("🌷 validToken", validToken);
        if (validToken) {
          // Decode token để lấy user info

          const userInfo: any = tokenManager.decodeToken(validToken);
          if (userInfo) {
            $currentUser(userInfo);
            handler.authenticated({
              userInfo,
              token: validToken,
            });
          }
        } else {
          console.log("❌ No valid token found");
          Sentry.captureMessage("❌ No valid token found");
          await handler.unAuthenticated();
        }
      } catch (error) {
        Sentry.captureMessage("❌ Auth initialization error");
        console.error("❌ Auth initialization error:", error);
        await handler.unAuthenticated();
      } finally {
        // setLoading(false);
        $loadingAuth(false);
      }

      // $loadingAuth(false);
    };

    initializeAuth();
    // Listen for auth state changes từ Supabase
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event: any, session: any) => {
      console.log("🔥 event", event);
      if (event === "SIGNED_IN" && session) {
        try {
          console.log("🔥 session", session);

          const userInfo: any = await tokenManager.handleLogin(session);
          handler.authenticated({
            userInfo,
            token: session.access_token,
          });
          // Auto redirect to main app khi đăng nhập thành công
          router.replace("/(tabs)");
        } catch (error) {
          Sentry.captureMessage("❌ Login handling error");
          console.error("❌ Login handling error:", error);
          await handler.unAuthenticated();
        }
      } else if (event === "SIGNED_OUT") {
        // await tokenManager.clearTokens();
        // $currentUser(null);
        // $isAuthenticated(false);
        // $loadingAuth(false);
        await handler.unAuthenticated();

        // Auto redirect to login khi đăng xuất
        // router.replace("/(auth)/sign-in");
      } else if (event === "TOKEN_REFRESHED" && session) {
        try {
          const userInfo: any = await tokenManager.handleLogin(session);
          handler.authenticated({
            userInfo,
            token: session.access_token,
          });
        } catch (error) {
          Sentry.captureMessage("❌ Token refresh handling error");
          console.error("❌ Token refresh handling error:", error);
          await handler.unAuthenticated();
        }
      }
      // $loadingAuth(false);

      // setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  React.useEffect(() => {
    debugStorage();
    // fcm.initialize(); // Commented out - requires development build
  }, []);

  const authService: TypeAuthService = {
    loginWithEmailPassword: async (opts: { email: string; password: string }) =>
      null,
    logout: async () => {
      console.log("🔵 Starting logout...");

      // REFACTORED: Fire-and-forget pattern
      // Call signOut WITHOUT awaiting to prevent deadlock
      // onAuthStateChange will handle the SIGNED_OUT event and:
      // - Clear user state via handler.unAuthenticated()
      // - Navigate to /login via router.replace()
      supabase.auth
        .signOut()
        .then(() => {
          console.log("✅ Supabase signOut succeeded");
        })
        .catch((error: any) => {
          console.log("⚠️ SignOut error (continuing anyway):", error);
          Sentry.captureMessage("SignOut failed but continued");
        });

      console.log(
        "✅ Logout initiated, onAuthStateChange will handle the rest"
      );
      // onAuthStateChange SIGNED_OUT event will:
      // - Call handler.unAuthenticated()
      // - Navigate to /login
    },

    isAuthenticated: () => false,
    generateRedirectUrl: (opts: {
      path: string;
      params: object;
      options?: object;
    }) => "",
    getRedirectUrl: () => "",
    handleLoginSuccess: async (data: any) => {
      console.log({ data });
      const { data: restoreResult } = await supabase.rpc(
        "restore_account_on_login"
      );

      // 3. Hiển thị thông báo nếu đã restore
      if (restoreResult?.restored) {
        Alert.alert(
          "Tài khoản đã được khôi phục",
          "Yêu cầu xóa tài khoản đã được hủy. Tài khoản của bạn hoạt động trở lại bình thường.",
          [{ text: "Đã hiểu" }]
        );
      }
    },
    removeAccount: async () => {
      // const res = await AdminService.removeAccount();
      // handleResponse({
      //   res,
      //   onSuccess: async () => {
      //     authService.logout();
      //   },
      // });
      // console.log({ res });
    },
    // onLoginRedirect: () => {},
  };

  return (
    <AuthContext.Provider
      value={{
        authService,
        currentUser,
        user,
        userMembership,
        authToken,
        loadingAuth,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export const useAuthContext = () => {
  return useContext(AuthContext);
};
export default AuthProvider;
