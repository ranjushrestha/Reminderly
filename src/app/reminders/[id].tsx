import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useTheme } from "../../../context/ThemeContext";
import {
  deleteReminder,
  getReminders,
  updateReminder,
} from "../../../database/db";
import { cancelReminderNotification } from "../../../utils/notification";
import { Reminder } from "../../../utils/reminders";

export default function ViewReminder() {
  const { theme } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  console.log("ID:", id);

  const [reminder, setReminder] = useState<Reminder | null>(null);

  // Load the selected reminder
  const loadReminder = useCallback(async () => {
    try {
      // const stored = await AsyncStorage.getItem(STORAGE_KEY);

      // const reminders: Reminder[] = stored ? JSON.parse(stored) : [];

      const reminders = await getReminders();

      const found = reminders.find((item) => item.id === id) ?? null;

      setReminder(found);
    } catch (error) {
      console.error("Could not load reminder:", error);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      loadReminder();
    }, [loadReminder]),
  );

  // Update a reminder in AsyncStorage
  // const updateStoredReminder = async (updated: Reminder) => {
  //   const stored = await AsyncStorage.getItem(STORAGE_KEY);

  //   const reminders: Reminder[] = stored ? JSON.parse(stored) : [];

  //   const updatedReminders = reminders.map((item) =>
  //     item.id === id ? updated : item,
  //   );

  //   await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReminders));

  //   setReminder(updated);
  // };

  const updateStoredReminder = async (updated: Reminder) => {
    await updateReminder(updated);

    setReminder(updated);
  };

  // Combine the saved date and time
  const getReminderDateTime = (item: Reminder) => {
    const reminderDate = new Date(item.date);
    const reminderTime = new Date(item.time);

    reminderDate.setHours(
      reminderTime.getHours(),
      reminderTime.getMinutes(),
      0,
      0,
    );

    return reminderDate;
  };

  // Mark reminder as completed
  const handleComplete = async () => {
    if (!reminder) return;

    try {
      // 1. Cancel its scheduled notification
      await cancelReminderNotification(reminder.notificationId);

      // 2. Update reminder status and clear notification ID
      const updatedReminder: Reminder = {
        ...reminder,
        completed: true,
        notificationId: null,
      };

      // 3. Save updated reminder
      await updateStoredReminder(updatedReminder);

      Alert.alert("Completed", "Reminder marked as completed.");
    } catch (error) {
      console.error("Could not complete reminder:", error);

      Alert.alert("Error", "Could not complete this reminder.");
    }
  };

  // Delete reminder
  const handleDelete = () => {
    if (!reminder) return;

    Alert.alert(
      "Delete reminder?",
      "This reminder will be permanently deleted.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              // 1. Cancel scheduled notification
              await cancelReminderNotification(reminder.notificationId);

              // 2. Delete reminder from SQLite
              await deleteReminder(id);

              // 3. Navigate back
              router.back();
            } catch (error) {
              console.error("Could not delete reminder:", error);

              Alert.alert("Error", "Could not delete this reminder.");
            }
          },
        },
      ],
    );
  };

  if (!reminder) {
    return (
      <View style={styles.center}>
        <Text style={styles.missing}>Reminder not found.</Text>

        <Pressable onPress={() => router.back()}>
          <Text style={styles.link}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const scheduledDate = getReminderDateTime(reminder);

  const status = reminder.completed ? "Completed" : "Pending";

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </Pressable>

        <View style={{ width: 24 }} />
      </View>

      <Text style={[styles.title, { color: theme.text }]}>
        {reminder.title}
      </Text>

      {!!reminder.description && (
        <Text style={[styles.description, { color: theme.icon }]}>
          {reminder.description}
        </Text>
      )}

      <View style={styles.infoRow}>
        <Ionicons name="calendar-outline" size={20} color={theme.icon} />

        <Text style={[styles.info, { color: theme.textSecondary }]}>
          {scheduledDate.toLocaleDateString(undefined, {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="time-outline" size={20} color={theme.icon} />

        <Text style={[styles.info, { color: theme.textSecondary }]}>
          {scheduledDate.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Ionicons
          name={reminder.completed ? "checkmark-circle" : "time-outline"}
          size={20}
          color={reminder.completed ? "#16A34A" : "#D97706"}
        />
        <Text style={[styles.info, { color: theme.textSecondary }]}>
          {status}
        </Text>
      </View>

      {!reminder.completed && (
        <Pressable style={styles.primaryButton} onPress={handleComplete}>
          <Text style={[styles.primaryText, { color: theme.success }]}>
            Mark as completed
          </Text>
        </Pressable>
      )}

      <Pressable style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteText}>Delete Reminder</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  missing: {
    color: "#111827",
    fontSize: 18,
    marginBottom: 12,
  },
  link: {
    color: "#E8362B",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#6B7280",
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  info: {
    fontSize: 16,
    color: "#374151",
  },
  primaryButton: {
    borderRadius: 14,
    paddingHorizontal: 2,
    paddingVertical: 8,
    alignItems: "center",
    marginTop: 28,
  },
  primaryText: {
    color: "#346c2d",
    fontSize: 16,
    fontWeight: "bold",
  },
  deleteButton: {
    padding: 16,
    alignItems: "center",
    marginTop: 12,
  },
  deleteText: {
    color: "#DC2626",
    fontSize: 15,
    fontWeight: "600",
  },
});
