import { useEffect, useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput, View, FlatList, TouchableHighlight } from "react-native";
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
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Bestiário" }} />

      <View style={styles.form}>

        <Text style={[styles["message"], { padding: message != "" ? 4 : 0 }]}>{message}</Text>

        <View style={styles["field"]}>
          <Text style={styles["field-label"]}>Nome *</Text>
          <TextInput
            style={styles["field-input"]}
            value={name}
            onChangeText={setName}
            placeholder="Nome"
            placeholderTextColor="#7b827a"
          />
        </View>

        <View style={styles["field"]}>
          <Text style={styles["field-label"]}>Habitat *</Text>
          <TextInput
            style={styles["field-input"]}
            value={habitat}
            onChangeText={setHabitat}
            placeholder="Habitat..."
            placeholderTextColor="#7b827a"
          />
        </View>

        <View style={styles["field"]}>
          <Text style={styles["field-label"]}>Perigo *</Text>
          <TextInput
            style={styles["field-input"]}
            value={threat}
            onChangeText={setThreat}
            placeholder="Perigo"
            placeholderTextColor="#7b827a"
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
            placeholderTextColor="#7b827a"
          />
        </View>
      </View>

      <View>
        <View style={styles["button-wrapper"]}>
          <Button title="Salvar" onPress={save} color="#538532" />
        </View>
      </View>

      <FlatList style={styles.list}
        data={beasts}
        renderItem={({ item }) => (
          <View style={styles["item-wrapper"]}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles["item"]}
            >
              <View style={styles["item-actions"]}>
                <TouchableHighlight
                  onPress={() => { edit(item) }}
                  style={styles["actions"]}
                  underlayColor="#4b5749"
                >
                  <View style={styles["action-edit"]}>
                    <MaterialIcons name="edit" size={22} color="#FFF" />
                  </View>
                </TouchableHighlight>
                <TouchableHighlight
                  onPress={() => { remove(item.id) }}
                  style={styles["actions"]}
                  underlayColor="#692d27"
                >
                  <View style={styles["action-delete"]}>
                    <MaterialIcons name="delete-outline" size={22} color="#FFF" />
                  </View>
                </TouchableHighlight>
              </View>
              <Link href={`/beast/${item.id}`}>
                <Text style={styles["item-text"]}>{item.nome} / {Number(item.perigo)}</Text>
                <Text style={styles["item-subtext"]}>{item.habitat}</Text>
                <Text style={styles["item-subtext"]}>{item.poder}</Text>
              </Link>
            </ScrollView>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  'debug': {
    borderColor: '#fe0000',
    borderWidth: 2,
  },
  'item-actions': {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  'actions': {
    alignItems: 'center',
    borderRadius: 22,
    justifyContent: 'center',
    width: 36,
    height: 36,
  },
  'action-delete': {
    backgroundColor: '#853A32',
    borderRadius: 22,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  'action-edit': {
    backgroundColor: '#5f6d5d',
    borderRadius: 22,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  'container': {
    backgroundColor: "#f5f4f1",
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  'field': {
    gap: 2,
  },
  'field-input': {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dfe3dc",
    borderRadius: 10,
    width: "100%",
    padding: 10,
    fontSize: 14,
    color: "#1f1f1f",
  },
  'field-label': {
    fontSize: 12,
  },
  'form': {
    alignItems: "stretch",
    flexDirection: "column",
    gap: 6,
  },
  'message': {
    color: "#B91C1C",
    alignSelf: 'center'
  },
  'button-wrapper': {
    backgroundColor: "#6b8e4e",
    borderRadius: 10,
    marginBottom: 20,
    marginTop: 10,
    overflow: "hidden",
  },
  'list': {
    flex: 1,
  },
  'item-wrapper': {
    marginBottom: 10,
    width: "100%",
  },
  'item': {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#6b8e4e",
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    minHeight: 64,
    minWidth: "100%",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  'item-text': {
    color: "#1f1f1f",
    fontSize: 16,
  },
  'item-subtext': {
    marginBottom: 4,
    color: "#68756b",
    fontSize: 12,
  },
});