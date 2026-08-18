import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Background from "../src/components/backgroud";
import TireLoading from "../src/components/TireLoading";
import { colors } from "../src/theme";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const abrirURL = () => {
    Linking.openURL("https://hercules1997.github.io/my-portfolio/");
  };
  return (
    <Background overlayOpacity={0.7}>
      <TireLoading size={150} visible={loading} />

      <Background overlayOpacity={0.5}>
        <View style={styles.screen}>
          <View style={styles.container}>
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push("/formLaudo")}
            >
              <MaterialCommunityIcons
                name="camera-plus"
                size={50}
                color={colors.primary}
              />

              <Text style={styles.text}>Laudo com foto</Text>
              <Text style={styles.textSecond}>Cadastrar laudo com foto</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push("/listLaudos")}
            >
              <MaterialCommunityIcons
                name="list-box"
                size={50}
                color={colors.primary}
              />
              <Text style={styles.text}>Lista de Laudos</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.containerAuthor}>
          <Text style={styles.author}>
            Desenvolvido por:
            <TouchableOpacity onPress={() => abrirURL()}>
              <Text style={{ color: "#1976d2" }}> Hércules C. Andrade</Text>
            </TouchableOpacity>
          </Text>
          <Text style={styles.version}>Versão 0.0.2</Text>
        </View>
      </Background>
    </Background>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center", // centro vertical
    alignItems: "center", // centro horizontal
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.83)", // ajuste a opacidade aqui
  },
  content: {
    flex: 1,
    zIndex: 10,
  },
  screen: {
    flex: 1,
    justifyContent: "center", // centro vertical
    alignItems: "center", // centro horizontal
  },

  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "90%", //
    justifyContent: "space-between",
  },

  card: {
    width: "45%",
    height: 140,
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#16a811ba",
    borderRadius: 28,
    borderWidth: 3,

    backgroundColor: "#2f2f2f",
  },

  author: {
    width: "100%",
    color: colors.text.white,
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    paddingBottom: 15,
  },

  containerAuthor: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },

  version: {
    flexDirection: "row",
    paddingBottom: 40,
    color: colors.white,
  },

  icon: { fontSize: 36 },

  text: {
    color: colors.white,
  },
  textSecond: {
    color: "gray",

    fontSize: 10,
    flexWrap: "wrap",
    width: 100,
  },
  textArrow: {
    color: colors.primary,
    fontWeight: "bold",
    elevation: 9,
    fontSize: 28,
    backgroundColor: "#484848",
  },
  arrow: {
    width: 40,

    height: 40,
    borderRadius: "50%",
    // position: "absolute",
    // bottom: -15,
    left: -10,
    elevation: 9,
    backgroundColor: "#484848",
  },
});
