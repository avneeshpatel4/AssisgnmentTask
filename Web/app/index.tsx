import React, { useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { WebView } from "react-native-webview";
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";

// ✅ Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function WebViewPage() {
  const router = useRouter();

  // 🪄 Ask user for notification permission
  useEffect(() => {
    const setupNotifications = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        alert("Permission not granted for notifications!");
      }
    };
    setupNotifications();
  }, []);

  // 🔔 Function to send local notification
  const sendNotification = async (message: string) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "🔔 Local Notification",
        body: message,
      },
      trigger: { seconds: Math.floor(Math.random() * 3) + 2 },
    });
  };

  return (
    <View className="flex-1 bg-white items-center pt-12">
      <Text className="text-2xl font-bold text-gray-800 mb-3">
        🌐 WebView + Local Notifications
      </Text>

      {/* 🌎 WebView Box */}
      <View className="h-80 w-11/12 rounded-2xl overflow-hidden border border-gray-300 mb-5">
        <WebView source={{ uri: "https://reactnative.dev" }} className="flex-1" />
      </View>

      {/* 🔘 Button 1 */}
      <TouchableOpacity
        className="bg-blue-600 w-4/5 py-3 rounded-2xl mb-3"
        onPress={() => sendNotification("First notification triggered!")}
      >
        <Text className="text-white text-base font-semibold text-center">
          Send Notification 1
        </Text>
      </TouchableOpacity>

      {/* 🔘 Button 2 */}
      <TouchableOpacity
        className="bg-orange-500 w-4/5 py-3 rounded-2xl mb-3"
        onPress={() => sendNotification("Second notification triggered!")}
      >
        <Text className="text-white text-base font-semibold text-center">
          Send Notification 2
        </Text>
      </TouchableOpacity>

      {/* ▶️ Navigate to Video Page */}
      <TouchableOpacity
        className="bg-green-600 w-4/5 py-3 rounded-2xl mt-2"
        onPress={() => router.push("/video")}
      >
        <Text className="text-white text-base font-semibold text-center">
          Go to Video Player ▶️
        </Text>
      </TouchableOpacity>
    </View>
  );
}
