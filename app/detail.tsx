import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { conferences } from "../constants/conferences";

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  const conf = conferences.find((c) => c.id === Number(id));

  if (!conf) {
    return (
      <View style={styles.container}>
        <Text>Conferencia no encontrada</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={conf.image} style={styles.image} />
      <Text style={styles.title}>{conf.title}</Text>
      <Text style={styles.speaker}>Disertante: {conf.speaker}</Text>
      <Text style={styles.time}>
        Horario: {conf.start} - {conf.end}
      </Text>
      <Text style={styles.description}>{conf.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  speaker: {
    fontSize: 16,
    marginBottom: 5,
  },
  time: {
    fontSize: 14,
    marginBottom: 15,
    color: "#555",
  },
  description: {
    fontSize: 16,
    textAlign: "justify",
    lineHeight: 22,
  },
});
