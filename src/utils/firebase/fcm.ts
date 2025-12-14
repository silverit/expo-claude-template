import messaging from "@react-native-firebase/messaging";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { VERSION } from "hooks/useLocalStorage";
import helper from "utils/helper";
// import NotificationService from "services/notification";

class FCMService {
  private static instance: FCMService;
  private fcmToken: string | null = null;
  private listeners: ((token: string | null) => void)[] = [];
  //   private isRegistered: boolean = false; //

  static getInstance(): FCMService {
    if (!FCMService.instance) {
      FCMService.instance = new FCMService();
    }
    return FCMService.instance;
  }
  // ✅ Move vào class
  //   async registerDevice({
  //     platform,
  //     deviceName,
  //     appVersion,
  //     osVersion,
  //   }: {
  //     platform?: string;
  //     deviceName?: string;
  //     appVersion?: string;
  //     osVersion?: string;
  //   } = {}) {
  //     if (!this.fcmToken) {
  //       console.warn("No FCM token available for device registration");
  //       return null;
  //     }

  //     const payload: any = helper.normalizeParams({
  //       token: this.fcmToken, // ✅ Sử dụng internal token
  //       platform: platform || `${Platform.OS}`.toUpperCase(),
  //       deviceName: deviceName || Device.deviceName,
  //       appVersion: appVersion || Application.nativeApplicationVersion,
  //       osVersion: osVersion || Device.osVersion,
  //     });

  //     console.log("✅ ~ registerDevice ~ payload:", payload);
  //     const res = await NotificationService.registerDevice(payload);
  //     console.log("✅ ~ registerDevice ~ res:", res);
  //     // ✅ Track registration state
  //     if (res && res.success) {
  //       this.isRegistered = true;
  //     }
  //     console.log("✅ ~ registerDevice ~ res:", res);
  //     return res;
  //   }

  //   async unregisterDevice() {
  //     if (!this.fcmToken) {
  //       console.warn("No FCM token available for device unregistration");
  //       return null;
  //     }

  //     const payload: any = helper.normalizeParams({
  //       token: this.fcmToken, // ✅ Sử dụng internal token
  //     });

  //     console.log("❌ ~ unregisterDevice ~ payload:", payload);
  //     const res = await NotificationService.unregisterDevice(payload);
  //     console.log("❌ ~ unregisterDevice ~ res:", res);
  //     if (res && res.success) {
  //       this.isRegistered = false;
  //     }
  //     return res;
  //   }
  private setupTokenRefreshListener() {
    messaging().onTokenRefresh(async (newToken) => {
      console.log("🔄 FCM Token refreshed:", newToken);

      // ✅ Update internal token
      await this.setToken(newToken);

      // ✅ Tự động re-register device với token mới
      //   if (this.fcmToken && this.isRegistered) {
      //     try {
      //       await this.registerDevice();
      //       console.log("✅ Device re-registered with new token");
      //     } catch (error) {
      //       console.error(
      //         "❌ Failed to re-register device with new token:",
      //         error
      //       );
      //     }
      //   }
    });
  }
  async initialize() {
    // Lấy token từ storage
    const savedToken = await AsyncStorage.getItem(
      `@lookme::fcmToken::${VERSION}`
    );
    if (savedToken) {
      const parsed = JSON.parse(savedToken);
      this.fcmToken = parsed.value;
    }

    // Lấy token mới từ Firebase
    const newToken = await this.requestFCMToken();
    if (newToken && newToken !== this.fcmToken) {
      await this.setToken(newToken);
    }
    // ✅ Setup token refresh listener sau khi initialize xong
    this.setupTokenRefreshListener();
  }

  private async requestFCMToken(): Promise<string | null> {
    try {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        const token = await messaging().getToken();
        return token;
      }
    } catch (error) {
      console.error("Error getting FCM token:", error);
    }
    return null;
  }

  private async setToken(token: string | null) {
    this.fcmToken = token;

    // Lưu vào storage
    if (token) {
      await AsyncStorage.setItem(
        `@candieu::fcmToken::${VERSION}`,
        JSON.stringify({ value: token })
      );
    }

    // Notify listeners
    this.listeners.forEach((listener) => listener(token));
  }

  getToken(): string | null {
    return this.fcmToken;
  }

  onTokenChange(listener: (token: string | null) => void) {
    this.listeners.push(listener);
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
}

export default FCMService.getInstance();
