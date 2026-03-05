import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MapsApp</Text>
      <Text style={styles.subtitle}>Explora el mapa y tu ubicación</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#111827",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: "#6B7280",
  },
});
