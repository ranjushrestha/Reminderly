import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

type ReminderCardProps = {
  id: string;
  title: string;
  description?: string;
  day: string;
  time: string;
  status: "pending" | "completed";
};

const ReminderCard = ({
  id,
  title,
  description,
  day,
  time,
  status,
}: ReminderCardProps) => {
  const { theme } = useTheme();
  return (
    <Pressable
      style={[
        styles.card,
        { backgroundColor: theme.background, borderColor: theme.border },
      ]}
      onPress={() => router.push(`/reminders/${id}`)}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.subtitle, { color: theme.text }]}>
          {description}
        </Text>

        <View style={styles.dateTime}>
          <Ionicons name="calendar-outline" size={14} color="#6B7280" />
          <Text style={[styles.subtitle, { color: theme.textMuted }]}>
            {day}
          </Text>

          <Ionicons name="time-outline" size={14} color="#6B7280" />
          <Text style={[styles.subtitle, { color: theme.textMuted }]}>
            {time}
          </Text>
        </View>
      </View>

      <View style={styles.status}>
        <View
          style={[
            styles.pendingDot,
            {
              backgroundColor:
                status === "completed" ? theme.success : theme.pending,
            },
          ]}
        />
        <Text
          style={[
            styles.statusText,
            {
              color: status === "completed" ? theme.success : theme.pendingText,
            },
          ]}
        >
          {status}
        </Text>
      </View>
    </Pressable>
  );
};

export default ReminderCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  content: {
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  dateTime: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  pendingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F59E0B",
  },
  statusText: {
    fontSize: 12,
    color: "#92400E",
  },
  statusComp: {
    color: "green",
  },
});
