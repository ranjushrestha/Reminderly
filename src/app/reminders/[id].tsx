import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { STORAGE_KEY } from "./new";

export type Reminder = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  completed: boolean;
  notificationId?: string | null;
};

export default function ViewReminder() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [reminder, setReminder] = useState<Reminder | null>(null);

  const loadReminder = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const reminders = stored ? JSON.parse(stored) : [];

      const found = reminders.find((item: Reminder) => item.id === id) ?? null;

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

  const getReminderDateTime = (reminder: Reminder) => {
    const reminderDate = new Date(reminder.date);
    const reminderTime = new Date(reminder.time);

    reminderDate.setHours(
      reminderTime.getHours(),
      reminderTime.getMinutes(),
      0,
      0,
    );

    return reminderDate;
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

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </Pressable>

        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.title}>{reminder.title}</Text>

      {!!reminder.description && (
        <Text style={styles.description}>{reminder.description}</Text>
      )}

      <View style={styles.infoRow}>
        <Ionicons name="calendar-outline" size={20} color="#6B7280" />
        <Text style={styles.info}>
          {scheduledDate.toLocaleDateString(undefined, {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="time-outline" size={20} color="#6B7280" />
        <Text style={styles.info}>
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
        <Text style={styles.info}>
          {reminder.completed ? "Completed" : "Pending"}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { padding: 20, paddingBottom: 40 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  missing: { color: "#111827", fontSize: 18, marginBottom: 12 },
  link: { color: "#E8362B" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#111827" },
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
  info: { fontSize: 16, color: "#374151" },
});
