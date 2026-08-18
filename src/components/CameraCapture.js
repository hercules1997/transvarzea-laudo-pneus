
import * as ImagePicker from "expo-image-picker";
import {
  Alert,
  Keyboard,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CameraCapture({ onCapture }) {
  async function processarImagem(uri) {
    onCapture({
      id: Date.now().toString() + Math.random().toString(36).substring(2),

      uri,
    });
  }

  async function abrirCamera() {
    try {
      Keyboard.dismiss();

      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert("Permissão necessária", "A câmera precisa ser autorizada.");

        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        quality: 0.7,
        allowsEditing: false,
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
      });

      if (result.canceled) {
        return;
      }

      const asset = result.assets?.[0];

      if (!asset?.uri) {
        throw new Error("Não foi possível obter a imagem capturada.");
      }

      await processarImagem(asset.uri);
    } catch (error) {
      console.error("Erro ao abrir câmera:", error);

      Alert.alert("Erro", "Não foi possível capturar a foto.");
    }
  }

  async function abrirGaleria() {
    try {
      Keyboard.dismiss();

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permissão necessária",
          "O acesso à galeria precisa ser autorizado.",
        );

        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,

        quality: 0.7,

        allowsMultipleSelection: true,

        selectionLimit: 4,
      });

      if (result.canceled) {
        return;
      }

      const assets = result.assets || [];

      if (assets.length === 0) {
        return;
      }

      if (assets.length > 4) {
        Alert.alert("Limite de fotos", "Selecione no máximo 4 fotos por vez.");

        return;
      }

      for (const asset of assets) {
        if (asset?.uri) {
          await processarImagem(asset.uri);
        }
      }
    } catch (error) {
      console.error("Erro ao abrir galeria:", error);

      Alert.alert("Erro", "Não foi possível selecionar as fotos.");
    }
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={abrirCamera}>
        <Text style={styles.buttonText}>Tirar Foto</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={abrirGaleria}
      >
        <Text style={styles.buttonText}>Selecionar da Galeria</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  button: {
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 8,
  },

  secondaryButton: {
    backgroundColor: "#333",
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});