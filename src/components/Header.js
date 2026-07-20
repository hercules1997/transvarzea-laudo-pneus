import {
  Alert,
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { colors } from "../theme";
import { styles } from "./styles/Header.styles";

export default function Header({ title, subtitle, showBackButton = true }) {
  const router = useRouter();

  const confirmarSaida = () => {
    Alert.alert(
      "Deseja sair?",
      "Se você sair agora, todos os dados preenchidos serão perdidos.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Sair",
          style: "destructive",
          onPress: () => router.back(),
        },
      ],
      { cancelable: true },
    );
  };

  return (
    <View style={styles.header}>
      <ImageBackground style={styles.background}>
        <View style={styles.head}>
          {showBackButton ? (
            <TouchableOpacity
              onPress={confirmarSaida}
              style={styles.backButton}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={24} color={colors.text.black} />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 40 }} />
          )}

          <Image
            source={require("../../assets/images/logo-fm-pneus.png")}
            style={styles.logo}
          />

          {/* Espaço para alinhamento */}
          <View style={{ width: 40 }} />
        </View>

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </ImageBackground>
    </View>
  );
}
