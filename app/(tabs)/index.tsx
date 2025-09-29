import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { conferences } from "../../constants/conferences";


export default function HomeScreen() {
  const router = useRouter();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push({ pathname: "/detail", params: { id: item.id } })}
    >
      <Image source={item.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.speaker}>{item.speaker}</Text>
        <Text style={styles.time}>{item.start} - {item.end}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={conferences}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />

      {/* Botón de Mapa como Card */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/map")}
      >
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>
          Mapa de cervecerías
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  card: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    padding: 10,
    marginBottom: 12,
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
  },
  image: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
  info: { flex: 1 },
  title: { fontSize: 16, fontWeight: "bold" },
  speaker: { fontSize: 14, color: "#444" },
  time: { fontSize: 12, color: "#666" },
});


