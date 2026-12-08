import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { STORAGE_KEY } from "@/app/reminders/new";
import EmptyState from "./EmptyState";
import ReminderCard from "./ReminderCard";

type Reminder = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  completed: boolean;
};

const UpcomingReminders = () => {
  const [reminders, setReminders] = useState<Reminder[]>([]);

  // Load reminders whenever the screen becomes focused
  useFocusEffect(
    useCallback(() => {
      const loadReminders = async () => {
        try {
          const storedData = await AsyncStorage.getItem(STORAGE_KEY);

          const parsedReminders: Reminder[] = storedData
            ? JSON.parse(storedData)
            : [];

          setReminders(parsedReminders);
        } catch (error) {
          console.log("Error loading reminders:", error);
        }
      };

      loadReminders();
    }, []),
  );

  // Combine the saved date and time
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

  // Filter pending reminders scheduled in the future
  const now = new Date();

  const upcomingReminders = reminders
    .filter((reminder) => {
      const reminderDateTime = getReminderDateTime(reminder);

      const isPending = !reminder.completed;
      const isFuture = reminderDateTime.getTime() > now.getTime();

      return isPending && isFuture;
    })
    .sort((a, b) => {
      return (
        getReminderDateTime(a).getTime() - getReminderDateTime(b).getTime()
      );
    });

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Upcoming Reminders</Text>

      {upcomingReminders.length === 0 ? (
        <EmptyState
          icon="calendar-outline"
          title="No upcoming reminders"
          subtitle="You're all caught up!"
        />
      ) : (
        upcomingReminders.map((reminder) => (
          <ReminderCard
            key={reminder.id}
            id={reminder.id}
            title={reminder.title}
            day={getReminderDateTime(reminder).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
              weekday: "short",
            })}
            time={getReminderDateTime(reminder).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
            status="pending"
          />
        ))
      )}
    </View>
  );
};

export default UpcomingReminders;

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginHorizontal: 16,
    marginBottom: 8,
  },
});
