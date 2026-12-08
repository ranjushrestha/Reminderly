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

  const now = new Date();

  // Upcoming: Pending reminders scheduled in the future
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

  // Previous: Completed or missed reminders
  const previousReminders = reminders
    .filter((reminder) => {
      const reminderDateTime = getReminderDateTime(reminder);

      const isCompleted = reminder.completed;
      const isMissed =
        !reminder.completed && reminderDateTime.getTime() <= now.getTime();

      return isCompleted || isMissed;
    })
    .sort((a, b) => {
      return (
        getReminderDateTime(b).getTime() - getReminderDateTime(a).getTime()
      );
    });

  return (
    <View style={styles.container}>
      {/* Upcoming Reminders */}
      <Text style={styles.heading}>Upcoming Reminders</Text>

      {upcomingReminders.length === 0 ? (
        <EmptyState
          icon="calendar-outline"
          title="No upcoming reminders"
          subtitle="You're all caught up!"
        />
      ) : (
        upcomingReminders.map((reminder) => {
          const scheduledDate = getReminderDateTime(reminder);

          return (
            <ReminderCard
              key={reminder.id}
              id={reminder.id}
              title={reminder.title}
              day={scheduledDate.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
                weekday: "short",
              })}
              time={scheduledDate.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
              status="pending"
            />
          );
        })
      )}

      {/* Previous Reminders */}
      <View style={styles.previousSection}>
        <Text style={styles.heading}>Previous Reminders</Text>

        {previousReminders.length === 0 ? (
          <EmptyState
            icon="time-outline"
            title="No previous reminders"
            subtitle="Your reminder history will appear here."
          />
        ) : (
          previousReminders.map((reminder) => {
            const scheduledDate = getReminderDateTime(reminder);

            return (
              <ReminderCard
                key={reminder.id}
                id={reminder.id}
                title={reminder.title}
                day={scheduledDate.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  weekday: "short",
                })}
                time={scheduledDate.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                status={reminder.completed ? "completed" : "pending"}
              />
            );
          })
        )}
      </View>
    </View>
  );
};

export default UpcomingReminders;

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    flex: 1,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginHorizontal: 16,
    marginBottom: 8,
  },
  previousSection: {
    marginTop: 28,
  },
});
