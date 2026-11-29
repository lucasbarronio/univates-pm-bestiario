import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, Stack, useLocalSearchParams } from "expo-router";

const BEASTS_API_ENDPOINT = "https://6aea2ee43d3dd3d37be6338e.mockapi.io/criaturas";

export default function Beast() {
  const { id } = useLocalSearchParams();
  const [name, setName] = useState("");
  const [habitat, setHabitat] = useState("");
  const [threat, setThreat] = useState("");
  const [strenght, setStrenght] = useState("");

  async function get() {
    const response = await fetch(`${BEASTS_API_ENDPOINT}/${id}`);
    const data = await response.json();

    if (response.status == 404) {
      router.replace("/bestiary");
      return;
    } else {
      setName(data.nome);
      setHabitat(data.habitat);
      setThreat(data.perigo);
      setStrenght(data.poder);
    }
  }

  useEffect(() => {
    get();
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <Stack.Screen options={{ title: `${name}` }} />

      <Text>{habitat}</Text>

      <Text>{threat}</Text>

      <Text>{strenght}</Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  'debug': {
    borderColor: '#fe0000',
    borderWidth: 2,
  },
  'container': {
    backgroundColor: "#f5f4f1",
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
});