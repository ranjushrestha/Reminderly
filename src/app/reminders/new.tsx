import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useTheme } from "../../../context/ThemeContext";
import { addReminder } from "../../../database/db";
import { scheduleReminderNotification } from "../../../utils/notification";
import { Reminder } from "../../../utils/reminders";

export const STORAGE_KEY = "@reminders";

const NewReminder = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [reminders, setReminders] = useState();

  const { theme, mode } = useTheme();

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert("Missing title", "Please enter a reminder title.");
      return;
    }

    // Combine the selected date and time.
    const scheduledDate = new Date(date);

    scheduledDate.setHours(time.getHours(), time.getMinutes(), 0, 0);

    // Do not allow reminders in the past.
    if (scheduledDate.getTime() <= Date.now()) {
      Alert.alert("Invalid time", "Please select a future date and time.");
      return;
    }

    const newReminder: Reminder = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      date: date.toISOString(),
      time: time.toISOString(),
      completed: false,
      notificationId: null,
    };

    try {
      // 1. Read existing reminders.
      // const existingData = await AsyncStorage.getItem(STORAGE_KEY);

      // const reminders: Reminder[] = existingData
      //   ? JSON.parse(existingData)
      //   : [];

      // 2. Schedule the notification.
      const notificationId = await scheduleReminderNotification(newReminder);

      // 3. Attach the notification ID to the reminder.
      const reminderToSave: Reminder = {
        ...newReminder,
        notificationId,
      };

      // 4. Save the reminder with its notification ID.
      // await AsyncStorage.setItem(
      //   STORAGE_KEY,
      //   JSON.stringify([...reminders, reminderToSave]),
      // );

      console.log("Notification ID:", notificationId);

      await addReminder(reminderToSave);

      // 5. Show the result.
      if (notificationId) {
        Alert.alert("Success", "Reminder saved and notification scheduled!", [
          { text: "OK", onPress: () => router.back() },
        ]);
      } else {
        Alert.alert(
          "Reminder saved",
          "Your reminder was saved, but its notification could not be scheduled. Check your notification permissions.",
          [{ text: "OK", onPress: () => router.back() }],
        );
      }
    } catch (error) {
      console.error("Failed to save reminder:", error);

      Alert.alert("Error", "Could not save your reminder. Please try again.");
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={theme.icon} />
        </Pressable>

        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Create Reminder
        </Text>

        <View style={{ width: 24 }} />
      </View>

      <Text style={[styles.heading, { color: theme.text }]}>
        What do you need to remember?
      </Text>

      <Text style={[styles.description, { color: theme.textMuted }]}>
        Add the details and choose when to be reminded.
      </Text>

      <Text style={[styles.label, { color: theme.text }]}>Reminder title</Text>

      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        placeholder="e.g. Study JavaScript"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={[styles.label, { color: theme.text }]}>
        Description (optional)
      </Text>

      <TextInput
        style={[
          styles.input,
          styles.textArea,
          { color: theme.text, borderColor: theme.border },
        ]}
        placeholder="Add some details..."
        value={description}
        onChangeText={setDescription}
        multiline
        textAlignVertical="top"
      />
      <Text style={[styles.label, { color: theme.text }]}>Date</Text>

      <Pressable
        style={[styles.pickerButton, { borderColor: theme.border }]}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={[styles.pickerText, { color: theme.textSecondary }]}>
          {date.toLocaleDateString()}
        </Text>

        <Ionicons name="calendar-outline" size={20} color={theme.icon} />
      </Pressable>
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          themeVariant={mode === "dark" ? "dark" : "light"}
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);

            if (selectedDate) {
              setDate(selectedDate);
            }
          }}
        />
      )}

      <Text style={[styles.label, { color: theme.text }]}>Time</Text>

      <Pressable
        style={[styles.pickerButton, { borderColor: theme.border }]}
        onPress={() => setShowTimePicker(true)}
      >
        <Text style={[styles.pickerText, { color: theme.textSecondary }]}>
          {time.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>

        <Ionicons name="time-outline" size={20} color={theme.icon} />
      </Pressable>

      {showTimePicker && (
        <DateTimePicker
          value={time}
          mode="time"
          themeVariant={mode === "dark" ? "dark" : "light"}
          onChange={(event, selectedTime) => {
            setShowTimePicker(false);

            if (selectedTime) {
              setTime(selectedTime);
            }
          }}
        />
      )}

      <Pressable
        style={[styles.saveButton, { backgroundColor: theme.primary }]}
        onPress={handleSave}
      >
        <Text style={styles.saveButtonText}>Save Reminder</Text>
      </Pressable>
    </ScrollView>
  );
};

export default NewReminder;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 28,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
    marginTop: 18,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: "#111827",
  },
  textArea: {
    height: 100,
  },
  pickerButton: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pickerText: {
    fontSize: 15,
    color: "#374151",
  },
  saveButton: {
    backgroundColor: "#E8362B",
    borderRadius: 14,
    padding: 17,
    alignItems: "center",
    marginTop: 32,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
