export const STORAGE_KEY = "@reminders";

export type Reminder = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  completed: boolean;
  notificationId?: string | null;
};

// The app stores the selected date and time separately. Combine them into
// one local Date whenever we need to compare or schedule the reminder.
export function getReminderDateTime(reminder: Pick<Reminder, "date" | "time">) {
  const selectedDate = new Date(reminder.date);
  const selectedTime = new Date(reminder.time);
  selectedDate.setHours(
    selectedTime.getHours(),
    selectedTime.getMinutes(),
    0,
    0,
  );
  return selectedDate;
}
