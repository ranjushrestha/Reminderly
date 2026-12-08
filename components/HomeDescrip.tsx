import { StyleSheet, Text, View } from "react-native";

const HomeDescrip = () => {
  const hour = new Date().getHours();

  let greeting = "";

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning!";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon!";
  } else {
    greeting = "Good Evening!";
  }

  return (
    <View style={{ marginTop: 20, paddingVertical: 18, paddingHorizontal: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", color: "#312E81" }}>
        {greeting}
      </Text>
      <Text style={{ fontSize: 18, color: "#36355f" }}>
        Stay on top of your day, one reminder at a time.
      </Text>
    </View>
  );
};

export default HomeDescrip;

const styles = StyleSheet.create({});
