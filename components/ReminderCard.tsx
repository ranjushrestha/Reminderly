import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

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
  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/reminders/${id}`)}
    >
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.title}>{description}</Text>

        <View style={styles.dateTime}>
          <Ionicons name="calendar-outline" size={14} color="#6B7280" />
          <Text style={styles.subtitle}>{day}</Text>

          <Ionicons name="time-outline" size={14} color="#6B7280" />
          <Text style={styles.subtitle}>{time}</Text>
        </View>
      </View>

      <View style={styles.status}>
        <View
          style={[
            styles.pendingDot,
            status === "completed" && styles.pendingColorSuccess,
          ]}
        />
        <Text
          style={[
            styles.statusText,
            status === "completed" && styles.statusComp,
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
    color: "#111827",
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
  pendingColorSuccess: {
    backgroundColor: "green",
  },
});
