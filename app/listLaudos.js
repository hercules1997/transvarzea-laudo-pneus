import { useEffect, useRef, useState, useMemo } from "react";
import {
  Alert,
  Animated,
  FlatList,
  Pressable,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Entypo, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import Constants from "expo-constants";
import * as FileSystem from "expo-file-system/legacy";
import * as IntentLauncher from "expo-intent-launcher";
import * as Sharing from "expo-sharing";

import { router } from "expo-router";
import Background from "../src/components/backgroud.js";
import Header from "../src/components/Header.js";
import TireLoading from "../src/components/TireLoading.js";
import { formatarData, gerarNomeZipCompleto } from "../src/utils/formatDate.js";
import { buscarLaudos, salvarLaudos } from "../src/utils/laudosStorage";
import { styles } from "./styles/listLaudos.styles.js";
import SearchBar from "../src/components/SearchBar/index.js";

const isExpoGo = Constants.appOwnership === "expo";

export default function ListLaudos() {
  const [laudos, setLaudos] = useState([]);
  const [selecionados, setSelecionados] = useState(new Set());
  const [modoSelecao, setModoSelecao] = useState(false);
  const [loading, setLoading] = useState(false);
  // const [abrindoPdf, setAbrindoPdf] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [pesquisa, setPesquisa] = useState("");
  const [filtros, setFiltros] = useState({
    numero: "",
    consultor: "",
    cliente: "",
    placa: "",
    marca: "",
    medida: "",
    avaria: "",
    data: "",
  });
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  const todosSelecionados =
    laudos.length > 0 && selecionados.size === laudos.length;

  useEffect(() => {
    carregarLaudos();
  }, []);

  async function carregarLaudos() {
    const dados = await buscarLaudos();
    setLaudos((dados || []).filter((l) => l?.uri));
  }

  function animarCheck() {
    scaleAnim.setValue(0.8);
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  }

  const laudosFiltrados = useMemo(() => {
    const texto = pesquisa.toLowerCase().trim();

    return laudos.filter((item) => {
      const dados = item.dados ?? item;

      return (
        item.id?.toString().includes(texto) ||
        formatarData(item.data)?.toLowerCase().includes(texto) ||
        (dados.consultor || "").toLowerCase().includes(texto) ||
        (dados.placa || "").toLowerCase().includes(texto) ||
        (dados.marca || "").toLowerCase().includes(texto) ||
        (dados.medida || "").toLowerCase().includes(texto) ||
        (dados.serie || "").toLowerCase().includes(texto) ||
        (dados.avaria || "").toLowerCase().includes(texto)
      );
    });
  }, [laudos, pesquisa]);

  function toggleSelecionado(uri) {
    setSelecionados((prev) => {
      const novo = new Set(prev);

      if (novo.has(uri)) {
        novo.delete(uri);
      } else {
        novo.add(uri);
        animarCheck();
      }

      if (novo.size === 0) {
        setModoSelecao(false);
      }

      return novo;
    });
  }

  function entrarModoSelecao(uri) {
    if (!modoSelecao) {
      Vibration.vibrate(80);
      setModoSelecao(true);
    }
    toggleSelecionado(uri);
  }

  function selecionarTodos() {
    if (todosSelecionados) {
      setSelecionados(new Set());
      setModoSelecao(false);
      return;
    }

    setSelecionados(new Set(laudos.map((l) => l.uri)));
    setModoSelecao(true);
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function visualizarPdf(uri) {
    try {
      setLoading(true);

      await wait(1000);

      const contentUri = await FileSystem.getContentUriAsync(uri);

      await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
        data: contentUri,
        flags: 1,
        type: "application/pdf",
      });
    } catch (error) {
      Alert.alert("Erro ao abrir o PDF", error);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 800);
    }
  }

  function duplicarLaudo(item) {
    router.push({
      pathname: "/formLaudo",
      params: {
        duplicar: "true",
        dados: JSON.stringify(item),
      },
    });
  }

  async function compartilharLaudos() {
    if (selecionados.size === 0) {
      Alert.alert("Selecione pelo menos um laudo");
      return;
    }

    const arquivos = [...selecionados];

    try {
      setLoading(true);

      if (isExpoGo && arquivos.length > 1) {
        Alert.alert(
          "Limitação do Expo Go",
          "No Expo Go só é possível compartilhar um arquivo por vez.\n\nGere o APK para múltiplos.",
        );
        return;
      }

      if (arquivos.length === 1) {
        await Sharing.shareAsync(arquivos[0], {
          mimeType: "application/pdf",
          dialogTitle: "Compartilhar Laudo",
        });
        return;
      }

      const { zip } = await import("react-native-zip-archive");

      const paths = arquivos.map((u) => u.replace("file://", ""));

      const zipPath = `${FileSystem.cacheDirectory}${gerarNomeZipCompleto()}`;

      const existe = await FileSystem.getInfoAsync(zipPath);
      if (existe.exists) {
        await FileSystem.deleteAsync(zipPath, { idempotent: true });
      }

      await zip(paths, zipPath.replace("file://", ""));

      await Sharing.shareAsync(zipPath, {
        mimeType: "application/zip",
        dialogTitle: "Compartilhar Laudos",
      });
    } catch (err) {
      console.log(err);
      Alert.alert("Erro ao compartilhar");
    } finally {
      setLoading(false);
    }
  }

  async function removerLaudos() {
    Alert.alert("Remover laudos?", "Esta ação não pode ser desfeita.", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Remover",
        style: "destructive",
        onPress: async () => {
          const restantes = laudos.filter((l) => !selecionados.has(l.uri));

          await Promise.all(
            laudos
              .filter((l) => selecionados.has(l.uri))
              .map((l) =>
                FileSystem.deleteAsync(l.uri, { idempotent: true }).catch(
                  () => {},
                ),
              ),
          );

          await salvarLaudos(restantes);
          setLaudos(restantes);
          setSelecionados(new Set());
          setModoSelecao(false);
        },
      },
    ]);
  }

  function renderItem({ item }) {
    const selecionado = selecionados.has(item.uri);
    const dados = item.dados ?? item;

    return (
      <Pressable
        onPress={() =>
          modoSelecao ? toggleSelecionado(item.uri) : visualizarPdf(item.uri)
        }
        onLongPress={() => entrarModoSelecao(item.uri)}
        delayLongPress={250}
        style={styles.card}
      >
        {modoSelecao && (
          <Animated.View
            style={[
              styles.selectCircle,
              selecionado && styles.selectCircleAtivo,
              selecionado && { transform: [{ scale: scaleAnim }] },
            ]}
          >
            {selecionado && (
              <Ionicons name="checkmark" size={16} color="#000" />
            )}
          </Animated.View>
        )}

        <View style={styles.cardContent}>
          <View style={styles.containerLeft}>
            <View style={styles.box}>
              <Text style={styles.title}>Laudo nº {item.id}</Text>
              <Text style={styles.text}>{formatarData(item.data)}</Text>
            </View>

            {(dados.medida || dados.marca) && (
              <Text style={styles.text}>
                <Text style={styles.label}>Medida e Marca:</Text>
                {dados.medida || " —"} - {dados.marca || " —"}
              </Text>
            )}
            <Text style={styles.text}>
              <Text style={styles.label}>Fogo: </Text>
              {dados.serie || " —"}
            </Text>

            <Text style={styles.text}>
              <Text style={styles.label}>Placa:</Text>
              {dados.placa || " Sem placa"}
            </Text>

            {dados.avaria && (
              <Text style={styles.text}>
                <Text style={styles.label}>Avaria:</Text> {dados.avaria}
              </Text>
            )}
          </View>

          <View style={styles.containerRight}>
            <TouchableOpacity onPress={() => duplicarLaudo(item)}>
              <MaterialCommunityIcons
                name="content-copy"
                size={24}
                color="#555"
              />
            </TouchableOpacity>
          </View>
        </View>
      </Pressable>
    );
  }
  return (
    <Background overlayOpacity={0.9}>
      <TireLoading size={150} visible={loading} />
      <SafeAreaView style={styles.safeArea}>
        <Header title="Lista de Laudos" />
        <SearchBar
          value={pesquisa}
          onChangeText={setPesquisa}
          onClear={() => setPesquisa("")}
          onOpenFilter={() => setModalVisible(true)}
        />

        <FlatList
          data={laudosFiltrados}
          keyExtractor={(item) => item.uri}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.empty}>Nenhum laudo gerado.</Text>
          }
        />

        {modoSelecao && (
          <View style={styles.fabBar}>
            <TouchableOpacity onPress={selecionarTodos}>
              <MaterialCommunityIcons
                name={
                  todosSelecionados
                    ? "checkbox-multiple-blank"
                    : "checkbox-multiple-marked"
                }
                size={30}
                color="#fff"
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={compartilharLaudos}>
              <Entypo name="share" size={30} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity onPress={removerLaudos}>
              <Ionicons name="trash" size={30} color="#f19494" />
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </Background>
  );
}
