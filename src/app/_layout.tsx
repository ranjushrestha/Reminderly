import * as Notifications from "expo-notifications";
import { Stack, router } from "expo-router";
import { useEffect, useRef } from "react";
import { StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  const handledNotificationId = useRef<string | null>(null);

  const lastNotificationResponse = Notifications.useLastNotificationResponse();

  useEffect(() => {
    if (!lastNotificationResponse) return;

    if (
      lastNotificationResponse.actionIdentifier !==
      Notifications.DEFAULT_ACTION_IDENTIFIER
    ) {
      return;
    }

    const notification = lastNotificationResponse.notification;

    const notificationId = notification.request.identifier;

    // Avoid navigating twice for the same tap
    if (handledNotificationId.current === notificationId) {
      return;
    }

    // Get the reminder ID from notification data
    const reminderId = notification.request.content.data?.reminderId;

    if (typeof reminderId !== "string") return;

    handledNotificationId.current = notificationId;
    Notifications.clearLastNotificationResponse();

    router.push({
      pathname: "/reminders/[id]",
      params: { id: reminderId },
    });
  }, [lastNotificationResponse]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#050508" }}>
        <StatusBar barStyle="light-content" />

        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
