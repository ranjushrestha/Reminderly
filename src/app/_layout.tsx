import * as Notifications from "expo-notifications";
import { Stack, router } from "expo-router";
import { useEffect, useRef } from "react";
import { StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ThemeProvider, useTheme } from "../../context/ThemeContext";
import { checkDatabase, initDatabase } from "../../database/db";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function RootLayoutContent() {
  const handledNotificationId = useRef<string | null>(null);

  const lastNotificationResponse = Notifications.useLastNotificationResponse();

  const { theme, mode } = useTheme();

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

    if (handledNotificationId.current === notificationId) {
      return;
    }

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
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: theme.background,
        }}
      >
        <StatusBar
          barStyle={mode === "dark" ? "light-content" : "dark-content"}
        />

        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: theme.background,
            },
          }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default function RootLayout() {
  useEffect(() => {
    initDatabase();
    checkDatabase();
  }, []);
  return (
    <ThemeProvider>
      <RootLayoutContent />
    </ThemeProvider>
  );
}
