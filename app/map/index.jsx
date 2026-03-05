import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import CustomMap from "@/components/CustomMap";
import { useLocation } from "@/lib/store/useLocation";

export default function MapScreen() {
  const { lastKnownLocation, getLocation } = useLocation();

  useEffect(() => {
    if (lastKnownLocation === null) getLocation();
  }, []);

  if (lastKnownLocation === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CustomMap initialLocation={lastKnownLocation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },
});
