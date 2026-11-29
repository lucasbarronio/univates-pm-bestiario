import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import MaterialIcons from "@react-native-vector-icons/material-icons";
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
    <SafeAreaView style={styles["screen"]} edges={["bottom"]}>
      <Stack.Screen options={{ title: `${name}` }} />

      <View style={styles["card"]}>
        <View style={styles["header"]}>
          <Text style={styles["card-title"]}>{name}</Text>
          <View
            style={[
              styles["danger-badge"],
              {
                backgroundColor:
                  Number(threat) === 1 ? "#3F6B33" :
                  Number(threat) === 2 ? "#5F6E1C" :
                  Number(threat) === 3 ? "#8F5F18" :
                  Number(threat) === 4 ? "#A34E22" :
                  "#A32B20",
              },
            ]}
          >
            <Text style={styles["danger-number"]}>{Number(threat)}</Text>
          </View>
        </View>

        <View style={styles["flex-space"]}>
          <MaterialIcons
            name="waves"
            size={264}
            color="#3F6B33"
            style={styles["watermark"]}
          />
        </View>

        <View style={styles["details"]}>
          <View style={styles["detail-row"]}>
            <MaterialIcons name="place" size={14} color="#8A6F2E" />
            <Text style={styles["detail-label"]}>Habitat</Text>
            <Text style={styles["detail-value"]}>{habitat}</Text>
          </View>

          <View style={styles["separator"]} />

          <View style={styles["detail-row"]}>
            <MaterialIcons name="bolt" size={14} color="#8A6F2E" />
            <Text style={styles["detail-label"]}>Poder</Text>
            <Text style={styles["detail-value"]}>{strenght}</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  "screen": {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#0E1712",
  },
  "card": {
    flex: 1,
    width: "90%",
    maxWidth: 400,
    alignSelf: "center",
    backgroundColor: "#EDE3CB",
    borderWidth: 10,
    borderColor: "#C9B98F",
    borderRadius: 4,
    padding: 20,
    gap: 16,
  },
  "header": {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    borderWidth: 3,
    borderColor: "#C9B98F",
    borderRadius: 2,
    padding: 12,
  },
  "danger-badge": {
    width: 48,
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#C8A24A",
    alignItems: "center",
    justifyContent: "center",
  },
  "danger-number": {
    fontWeight: "700",
    fontSize: 24,
    lineHeight: 28,
    color: "#F6EFDD",
  },
  "card-title": {
    flex: 1,
    fontWeight: "700",
    fontSize: 26,
    lineHeight: 32,
    color: "#1A1F17",
  },
  "flex-space": {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  "watermark": {
    opacity: 0.12,
  },
  "details": {
    gap: 16,
    marginVertical: 24,
    borderWidth: 3,
    borderColor: "#C9B98F",
    borderRadius: 2,
    padding: 12,
  },
  "detail-row": {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  "detail-label": {
    fontWeight: "700",
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    width: 76,
    color: "#4A4A3C",
  },
  "detail-value": {
    fontSize: 15,
    lineHeight: 22,
    color: "#1A1F17",
    flex: 1,
  },
  "separator": {
    height: 1,
    backgroundColor: "#8A6F2E",
    opacity: 0.35,
  },
});
