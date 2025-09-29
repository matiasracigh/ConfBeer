import React from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { conferences } from "../constants/conferences";

export default function MapScreen() {
  const breweries = Object.values(
    conferences.reduce((acc: any, conf) => {
      if (!acc[conf.brewery]) {
        acc[conf.brewery] = {
          brewery: conf.brewery,
          coords: conf.coords,
          image: conf.image,
        };
      }
      return acc;
    }, {})
  );

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -32.4815,
          longitude: -58.2385,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        {breweries.map((brew: any, index: number) => (
          <Marker
            key={index}
            coordinate={brew.coords}
            title={brew.brewery}
            description={`Cervecería ${brew.brewery}`}
          />
        ))}
      </MapView>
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
});
