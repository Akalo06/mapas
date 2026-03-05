import CustomPressable from "@/components/CustomPressable";
import CustomText from "@/components/CustomText";
import { usePermissionsStore } from "@/lib/store/usePermissions";
import { StyleSheet, Text, View } from "react-native";

const PermissionsScreen = () => {
  const { locationStatus, requestLocationPermission } = usePermissionsStore();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Permiso de ubicación</Text>

        <Text style={styles.description}>
          Necesitamos acceso a tu ubicación para mostrar tu posición en el mapa.
        </Text>

        <CustomPressable onPress={requestLocationPermission}>
          Habilitar ubicación
        </CustomPressable>

        <CustomText style={styles.status}>
          Estado actual: {locationStatus}
        </CustomText>
      </View>
    </View>
  );
};

export default PermissionsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "white",
    padding: 25,
    borderRadius: 16,
    alignItems: "center",
    elevation: 4,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  description: {
    textAlign: "center",
    marginBottom: 20,
    color: "#6B7280",
  },

  status: {
    marginTop: 15,
  },
});
