import { StyleSheet, Switch, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const currentDate = new Date();

  const date = currentDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    weekday: "short",
  });

  const { mode, setMode, theme } = useTheme();

  const isDark = mode === "dark";

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        padding: 8,
        marginTop: 16,
      }}
    >
      <Text
        style={{
          color: theme.text,
          fontSize: 20,
          fontWeight: "bold",
        }}
      >
        Reminderly
      </Text>

      <View style={styles.themeContainer}>
        <Text style={{ color: theme.text }}>{isDark ? "Dark" : "Light"}</Text>

        <Switch
          value={isDark}
          onValueChange={(value) => setMode(value ? "dark" : "light")}
        />
      </View>

      <Text style={{ color: theme.text }}>{date}</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  themeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
});
