import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { getReminderDateTime, Reminder } from "./reminders";

export async function requestNotificationPermission() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("reminders", {
      name: "Reminders",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#E8362B",
    });
  }

  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

export async function scheduleReminderNotification(reminder: Reminder) {
  const date = getReminderDateTime(reminder);
  if (reminder.completed || date.getTime() <= Date.now()) return null;

  try {
    const permissionGranted = await requestNotificationPermission();
    if (!permissionGranted) return null;

    return await Notifications.scheduleNotificationAsync({
      content: {
        title: reminder.title,
        body: reminder.description || "It's time for your reminder.",
        data: { reminderId: reminder.id },
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date,
        ...(Platform.OS === "android" ? { channelId: "reminders" } : {}),
      },
    });
  } catch (error) {
    // A notification failure should never prevent the reminder itself being saved.
    console.warn("Could not schedule reminder notification:", error);
    return null;
  }
}

export async function cancelReminderNotification(
  notificationId?: string | null,
) {
  if (!notificationId) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch (error) {
    console.warn("Could not cancel reminder notification:", error);
  }
}
