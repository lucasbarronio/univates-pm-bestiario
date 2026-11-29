import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View, FlatList, TouchableHighlight, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Stack } from "expo-router";
import MaterialIcons from "@react-native-vector-icons/material-icons";

const BEASTS_API_ENDPOINT = "https://6aea2ee43d3dd3d37be6338e.mockapi.io/criaturas";

export default function Bestiary() {
  const [beasts, setBeasts] = useState([]);
  const [itemId, setItemId] = useState(0);
  const [name, setName] = useState("");
  const [habitat, setHabitat] = useState("");
  const [threat, setThreat] = useState("");
  const [strenght, setStrenght] = useState("");
  const [message, setMessage] = useState("");

  function cleanInputs() {
    setItemId(0);
    setName("");
    setHabitat("");
    setThreat("");
    setStrenght("");
  }

  async function edit(item) {
    setItemId(item.id);
    setName(item.nome);
    setHabitat(item.habitat);
    setThreat(String(item.perigo));
    setStrenght(item.poder);
  }

  async function get() {
    const response = await fetch(BEASTS_API_ENDPOINT);
    const data = await response.json();

    if (data.length === 0) {
      setMessage("Nenhuma criatura publicada.");
      setBeasts([]);
    } else {
      setMessage("");
      setBeasts(data);
    }
  }

  async function remove(id) {
    await fetch(`${BEASTS_API_ENDPOINT}/${id}`, {
      method: "DELETE"
    });

    get();
  }

  async function save() {
    if (name === "" || threat === "" || habitat === "") {
      setMessage("Preencha os campos obrigatórios");
      return;
    }

    if (threat < 1 || threat > 5) {
      setMessage("Perigo deve estar entre 1 a 5");
      return;
    }

    if (itemId === 0) {
      await fetch(BEASTS_API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: name,
          habitat: habitat,
          perigo: threat,
          poder: strenght
        }),
      });
    } else {
      await fetch(`${BEASTS_API_ENDPOINT}/${itemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: name,
          habitat: habitat,
          perigo: threat,
          poder: strenght
        }),
      });
    }

    cleanInputs();
    get();
  }

  useEffect(() => {
    get();
  }, []);

  return (
    <SafeAreaView style={styles["screen"]} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Bestiário" }} />

      <View style={styles["panel"]}>
        <View style={styles["form"]}>
          {message !== "" ? (
            <View style={styles["message"]}>
              <Text style={styles["message-text"]}>{message}</Text>
            </View>
          ) : null}

          <View style={styles["field"]}>
            <Text style={styles["field-label"]}>Nome *</Text>
            <TextInput
              style={styles["field-input"]}
              value={name}
              onChangeText={setName}
              placeholder="Nome"
              placeholderTextColor="#6B6A55"
            />
          </View>

          <View style={styles["field"]}>
            <Text style={styles["field-label"]}>Habitat *</Text>
            <TextInput
              style={styles["field-input"]}
              value={habitat}
              onChangeText={setHabitat}
              placeholder="Habitat..."
              placeholderTextColor="#6B6A55"
            />
          </View>

          <View style={styles["field"]}>
            <Text style={styles["field-label"]}>Perigo *</Text>
            <TextInput
              style={styles["field-input"]}
              value={threat}
              onChangeText={setThreat}
              placeholder="Perigo"
              placeholderTextColor="#6B6A55"
              keyboardType="numeric"
              maxLength={1}
            />
          </View>

          <View style={styles["field"]}>
            <Text style={styles["field-label"]}>Poder</Text>
            <TextInput
              style={styles["field-input"]}
              value={strenght}
              onChangeText={setStrenght}
              placeholder="Poder"
              placeholderTextColor="#6B6A55"
            />
          </View>

          <Pressable
            style={styles["save-button"]}
            onPress={save}
          >
            <Text style={styles["save-button-text"]}>Salvar</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        style={styles["beast-list"]}
        data={beasts}
        ListEmptyComponent={
          <View style={styles["empty-state"]}>
            <Text style={styles["empty-state-text"]}>Nenhuma criatura publicada.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles["beast-item"]}>
            <View style={styles["card"]}>
              <View style={styles["beast-card-content"]}>
                <View
                  style={[
                    styles["danger-badge"],
                    {
                      backgroundColor:
                        Number(item.perigo) === 1 ? "#3F6B33" :
                        Number(item.perigo) === 2 ? "#5F6E1C" :
                        Number(item.perigo) === 3 ? "#8F5F18" :
                        Number(item.perigo) === 4 ? "#A34E22" :
                        "#A32B20",
                    },
                  ]}
                >
                  <Text style={styles["danger-number"]}>{Number(item.perigo)}</Text>
                </View>

                <Link href={`/beast/${item.id}`} asChild>
                  <Pressable style={styles["beast-info"]}>
                    <Text style={styles["beast-name"]}>
                      {item.nome}
                    </Text>
                    {item.habitat ? (
                      <View style={styles["attribute-tag"]}>
                        <MaterialIcons name="place" size={14} color="#8A6F2E" />
                        <Text style={styles["attribute-text"]}>{item.habitat}</Text>
                      </View>
                    ) : null}
                    {item.poder ? (
                      <View style={styles["attribute-tag"]}>
                        <MaterialIcons name="bolt" size={14} color="#8A6F2E" />
                        <Text style={styles["attribute-text"]}>{item.poder}</Text>
                      </View>
                    ) : null}
                  </Pressable>
                </Link>

                <View style={styles["beast-actions"]}>
                  <View style={styles["action-buttons"]}>
                    <TouchableHighlight
                      onPress={() => { edit(item) }}
                      style={[styles["icon-button"], styles["edit-button"]]}
                      underlayColor="#2F5227"
                    >
                      <View><MaterialIcons name="edit" size={16} color="#F6EFDD" /></View>
                    </TouchableHighlight>
                    <TouchableHighlight
                      onPress={() => { remove(item.id) }}
                      style={[styles["icon-button"], styles["delete-button"]]}
                      underlayColor="#7E241B"
                    >
                      <View><MaterialIcons name="delete-outline" size={16} color="#F6EFDD" /></View>
                    </TouchableHighlight>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}
      />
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
  "message": {
    backgroundColor: "#A93226",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#0A100C",
    marginBottom: 8,
  },
  "message-text": {
    fontSize: 13,
    lineHeight: 18,
    color: "#F6EFDD",
  },
  "panel": {
    backgroundColor: "#C9B98F",
    padding: 1,
    borderRadius: 4,
    boxShadow: "0 3px 0 rgba(0,0,0,0.50)",
    marginBottom: 24,
  },
  "form": {
    backgroundColor: "#EDE3CB",
    borderRadius: 3,
    padding: 20,
    gap: 8,
  },
  "field": {
    gap: 4,
  },
  "field-label": {
    fontWeight: "700",
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    color: "#4A4A3C",
  },
  "field-input": {
    height: 30,
    backgroundColor: "#F6EFDD",
    borderWidth: 1,
    borderColor: "#C9B98F",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 0,
    fontSize: 15,
    color: "#1A1F17",
  },
  "save-button": {
    height: 36,
    borderRadius: 6,
    backgroundColor: "#3F6B33",
    borderWidth: 1,
    borderColor: "#C8A24A",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    marginTop: 12,
  },
  "save-button-text": {
    color: "#E9E4D4",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  "beast-list": {
    flex: 1,
  },
  "beast-item": {
    marginBottom: 10,
  },
  "card": {
    backgroundColor: "#C9B98F",
    borderWidth: 6,
    borderColor: "#C9B98F",
    borderRadius: 4,
  },
  "beast-card-content": {
    backgroundColor: "#EDE3CB",
    borderRadius: 3,
    padding: 12,
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  "danger-badge": {
    width: 32,
    height: 32,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#0A100C",
    alignItems: "center",
    justifyContent: "center",
  },
  "danger-number": {
    fontWeight: "700",
    fontSize: 16,
    lineHeight: 24,
    color: "#F6EFDD",
  },
  "beast-info": {
    flex: 1,
    gap: 2,
  },
  "beast-name": {
    fontWeight: "700",
    fontSize: 18,
    lineHeight: 24,
    color: "#1A1F17",
  },
  "attribute-tag": {
    height: 24,
    borderRadius: 999,
    backgroundColor: "#F6EFDD",
    borderWidth: 1,
    borderColor: "#C9B98F",
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 4,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    maxWidth: "100%",
  },
  "attribute-text": {
    fontSize: 13,
    lineHeight: 16,
    color: "#4A4A3C",
    flexShrink: 1,
  },
  "beast-actions": {
    alignItems: "flex-end",
    gap: 6,
  },
  "action-buttons": {
    flexDirection: "row",
    gap: 8,
  },
  "icon-button": {
    width: 32,
    height: 32,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#0A100C",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 0 rgba(0,0,0,0.40)",
  },
  "edit-button": {
    backgroundColor: "#3F6B33",
  },
  "delete-button": {
    backgroundColor: "#A93226",
  },
  "empty-state": {
    backgroundColor: "#EDE3CB",
    borderWidth: 1,
    borderColor: "#C9B98F",
    borderRadius: 4,
    minHeight: 120,
    padding: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  "empty-state-text": {
    fontWeight: "700",
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    textAlign: "center",
    color: "#4A4A3C",
  },
});
