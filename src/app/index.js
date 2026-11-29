import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles["screen"]} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Painel" }} />

      <ScrollView>
        <View style={styles["welcome"]}>
          <Text style={styles["welcome-title"]}>Olá, Estudante</Text>
          <Text style={styles["welcome-subtitle"]}>Bem-vindo de volta</Text>
        </View>

        <Link href="/bestiary" asChild>
          <Pressable style={styles["card"]}>
            <Text style={styles["card-label"]}>Bestiário</Text>
            <Text style={styles["card-text"]}>
              Cada criatura registrada vira uma carta sobre a mesa.
            </Text>
          </Pressable>
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  "screen": {
    flex: 1,
    backgroundColor: "#0E1712",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  "welcome": {
    marginBottom: 24,
  },
  "welcome-title": {
    fontWeight: "700",
    fontSize: 32,
    lineHeight: 38,
    color: "#E9E4D4",
  },
  "welcome-subtitle": {
    fontSize: 15,
    lineHeight: 22,
    color: "#A7B0A2",
  },
  "card": {
    backgroundColor: "#EDE3CB",
    borderWidth: 10,
    borderColor: "#C9B98F",
    borderRadius: 4,
    padding: 20,
    gap: 12,
    marginBottom: 16,
  },
  "card-label": {
    fontWeight: "700",
    fontSize: 20,
    lineHeight: 26,
    color: "#3F6B33",
  },
  "card-text": {
    fontSize: 15,
    lineHeight: 22,
    color: "#514B3C",
  },
});
