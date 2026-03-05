import { useRef } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

export default function CustomMap() {
  const mapRef = useRef(null);

  const centerMap = () => {
    mapRef.current?.animateToRegion({
      latitude: 45.41256,
      longitude: -75.698931,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    });
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        showsPointsOfInterest={false}
        showsCompass={true}
        showsUserLocation={true}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: 45.41256,
          longitude: -75.698931,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker
          coordinate={{
            latitude: 45.41256,
            longitude: -75.698931,
          }}
          title="Mi ubicación"
          description="Aquí estoy"
        />

        <Marker
          coordinate={{
            latitude: 45.434005,
            longitude: -75.677708,
          }}
          title="Parque"
          description="Buen lugar para pasear"
        />
      </MapView>

      <TouchableOpacity style={styles.button} onPress={centerMap}>
        <Text style={styles.buttonText}>Centrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    flex: 1,
  },

  button: {
    position: "absolute",
    bottom: 40,
    right: 20,
    backgroundColor: "#4F46E5",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 30,
    elevation: 5,
  },

  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});
