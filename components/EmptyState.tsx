import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
}

const EmptyState = ({ icon, title, subtitle }: EmptyStateProps) => {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      {icon && <Ionicons name={icon} size={48} color="#9CA3AF" />}

      <Text style={[styles.title, { color: theme.textSecondary }]}>
        {title}
      </Text>

      {subtitle && (
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>
          {subtitle}
        </Text>
      )}
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  subtitle: {
    textAlign: "center",
    fontSize: 14,
    color: "#6B7280",
  },
});
