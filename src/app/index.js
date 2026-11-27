import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles["app"]}>
      <Stack.Screen options={{ title: "Painel" }} />

      <View style={styles["header"]}>
        <View style={styles["avatar"]} />
        <View>
          <Text style={styles["greetings"]}>Olá, Estudante</Text>
          <Text style={styles["subtitle"]}>Bem-vindo de volta</Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles["card"]}>
          <Link href="/bestiary" style={styles["card-link"]}>
            Bestiário →
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: "#f3f2ee",
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#dfe7d5",
  },

  greetings: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1f1f1f",
  },

  subtitle: {
    fontSize: 14,
    color: "#5e665a",
    marginTop: 2,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: "#e6e3dd",
  },

  'card-link': {
    fontSize: 22,
    fontWeight: "600",
    color: "#538532",
    marginTop: 4,
    alignSelf: 'center'
  },
});