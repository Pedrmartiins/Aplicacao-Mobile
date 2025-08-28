import { useEffect, useState } from "react";
import api from "./src/service/api.js"; 
import { Button, StyleSheet, Image, View } from "react-native";

export default function App() {
  const [dogImage, setDogImage] = useState(null);

  useEffect(() => {
    buscar();
  }, []);

  async function buscar() {
    try {
      const result = await api.get("https://dog.ceo/api/breeds/image/random");
      console.log(result.data.message);
      setDogImage(result.data.message); // a API retorna { message: "url", status: "success" }
    } catch (error) {
      console.log("Erro ao buscar imagem:", error);
    }
  }

  return (
    <View style={styles.container}>
      <Button title="Buscar novo doguinho 🐶" onPress={buscar} />

      {dogImage && (
        <Image
          source={{ uri: dogImage }}
          style={styles.image}
          resizeMode="contain"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
    padding: 20,
  },
  image: {
    width: 350,
    height: 350,
    marginTop: 20,
    borderRadius: 20,
  },
});
