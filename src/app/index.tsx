import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import Header from "../../components/Header";
import HomeDescrip from "../../components/HomeDescrip";
import UpcomingReminders from "../../components/UpcomingReminers";
import { useTheme } from "../../context/ThemeContext";

export default function Index() {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Header />
        <HomeDescrip />
        <UpcomingReminders />
      </ScrollView>

      <Pressable
        style={[styles.addButton, { backgroundColor: theme.primary }]}
        onPress={() => router.push("/reminders/new")}
      >
        <Ionicons name="add" color={theme.icon} size={30} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  addButton: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#E8362B",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
});
