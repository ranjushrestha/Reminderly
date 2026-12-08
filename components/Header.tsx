import { StyleSheet, Text, View } from "react-native";

const Header = () => {
  const currentDate = new Date();
  const date = currentDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    weekday: "short",
  });
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        padding: 8,
        marginTop: 16,
      }}
    >
      <Text style={{ color: "black", fontSize: 20, fontWeight: "bold" }}>
        Reminderly
      </Text>
      <Text style={{ color: "black" }}>{date}</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({});
