
import * as FileSystem from "expo-file-system/legacy";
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
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    onCapture({
      id: Date.now().toString() + Math.random(),
      uri,
      base64: `data:image/jpeg;base64,${base64}`,
    });
  }

  async function abrirCamera() {
    Keyboard.dismiss();
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permissão necessária", "A câmera precisa ser autorizada.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      allowsEditing: false,
    });

    if (result.canceled) return;

    await processarImagem(result.assets[0].uri);
  }

  async function abrirGaleria() {
    Keyboard.dismiss();
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permissão necessária",
        "O acesso à galeria precisa ser autorizado."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsMultipleSelection: true,
      selectionLimit: 0,
    });

    if (result.canceled) return;

    if (result.assets.length > 4) {
      Alert.alert("Limite de fotos", "Selecione no máximo 4 fotos por vez.");
      return;
    }

    await Promise.all(result.assets.map((asset) => processarImagem(asset.uri)));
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
