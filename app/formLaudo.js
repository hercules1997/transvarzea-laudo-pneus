/* eslint-disable react-hooks/exhaustive-deps */
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import CameraCapture from "../src/components/CameraCapture";
import QrCodeGenerator from "../src/components/QrCodeGenerator";

import { AVARIA_CAUSA } from "../src/data/avarias";
import { marcasDePneus } from "../src/data/marcasPneus";
import { tireSections } from "../src/data/medidas";
import { unidades } from "../src/data/unidade";

import { SafeAreaView } from "react-native-safe-area-context";
import Background from "../src/components/backgroud";
import Header from "../src/components/Header";
import ModernInput from "../src/components/inputModern";
import ModernSelect from "../src/components/ModernSelect";
import StyledMultiSelect from "../src/components/MultiSelect";
import TireLoading from "../src/components/TireLoading";
import { gerarPdf } from "../src/services/gerarPdf";
import { colors } from "../src/theme";
import gerarNumeroProtocolo from "../src/utils/gerarNumeroProtocolo";
import { salvarLaudo } from "../src/utils/laudosStorage";
import { validarSemanaAno } from "../src/utils/validacaoDot";
import validarPlaca from "../src/utils/validacaoPlaca";
import validarCampo from "../src/validator/validatorCamp";
import { styles } from "./styles/formLaudo.styles";

export default function FormLaudo() {
  const router = useRouter();
  const { duplicar, dados } = useLocalSearchParams();

  /* =======================
     FORM PRINCIPAL
  ======================= */
  const [form, setForm] = useState({
    unidade: "",
    cliente: "",
    solicitante: "",
    consultor: "",
    medida: "",
    marca: "",
    modelo: "",
    serie: "",
    profundidade: "0",
    desenho: "",
    dot: "",
    placa: "",
    avaria: "",
    causas: "",
    observacoes: "",
  });

  /* =======================
     ESTADOS GERAIS
  ======================= */
  const [fotos, setFotos] = useState([]);
  const [protocolo, setProtocolo] = useState("");
  const [qrCodeBase64, setQrCodeBase64] = useState("");
  const [gerandoPdf, setGerandoPdf] = useState(false);

  /* =======================
     DROPDOWNS
  ======================= */
  const [openAvaria, setOpenAvaria] = useState(false);
  const [valueUnidades, setValueUnidades] = useState(null);
  const [valueMedidas, setValueMedidas] = useState(null);
  const [valueMarcas, setValueMarcas] = useState(null);
  const [errors, setErrors] = useState({});
  const [erroSemanaAno, setErroSemanaAno] = useState(null);

  /* =======================
     AVARIAS (MULTI SELECT)
  ======================= */
  const [valueAvaria, setValueAvaria] = useState([]); // ARRAY
  const [causasAvaria, setCausasAvaria] = useState("");
  const [erroPlaca, setErroPlaca] = useState(null);

  /* =======================
     PERMISSÃO CÂMERA
  ======================= */
  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permissão necessária", "A câmera precisa ser autorizada.");
      }
    })();
  }, []);

  /* =======================
     DUPLICAR LAUDO
  ======================= */
  useEffect(() => {
    if (duplicar !== "true" || !dados) return;

    const laudo = JSON.parse(dados);

    setForm({
      unidade: laudo.unidade || "Maravilha (Matriz)",
      cliente: laudo.cliente || "",
      solicitante: laudo.solicitante || "Representante da empresa",
      consultor: laudo.consultor || "",
      medida: laudo.medida || "",
      marca: laudo.marca || "",
      modelo: laudo.modelo || "",
      serie: laudo.serie || "",
      desenho: laudo.desenho || "",
      profundidade: laudo.profundidade || "",
      dot: laudo.dot || "0000",
      placa: laudo.placa || "",
      avaria: laudo.avaria || "",
      causas: laudo.causas || "",
      observacoes: laudo.observacoes || "Nenhuma Observação",
    });

    if (laudo.avaria) {
      const avariasArray = laudo.avaria.split(", ");
      setValueAvaria(avariasArray);
    }

    setValueUnidades(laudo.unidade || null);
    setValueMedidas(laudo.medida || null);
    setValueMarcas(laudo.marca || null);

    setFotos([]);
  }, [duplicar, dados]);

  /* =======================
     GERAR CAUSAS (CORE)
  ======================= */
  useEffect(() => {
    if (!valueAvaria.length) {
      setCausasAvaria("");
      setForm((prev) => ({
        ...prev,
        avaria: "",
        causas: "",
      }));

      return;
    }

    const texto = valueAvaria
      .map((av) => {
        const causa = AVARIA_CAUSA[av];
        return causa ? `${av}\n${causa}` : null;
      })
      .filter(Boolean)
      .join("\n\n");
    setCausasAvaria(texto);
    console.log(texto);

    setForm((prev) => ({
      ...prev,
      avaria: valueAvaria.join(", "),
      causas: texto,
    }));
  }, [valueAvaria]);

  /* =======================
  GERAR PDF
  ======================= */
  useEffect(() => {
    if (!qrCodeBase64 || !protocolo) return;

    async function gerar() {
      try {
        setGerandoPdf(true);

        const pdf = await gerarPdf({
          numeroLaudo: protocolo,
          ...form,
          fotos,
          qrCode: qrCodeBase64,
        });

        await salvarLaudo(pdf);
        router.replace("/listLaudos");
      } catch (e) {
        console.log("ERRO AO GERAR PDF:", e);
      } finally {
        setGerandoPdf(false);
        setQrCodeBase64("");
      }
    }

    gerar();
  }, [qrCodeBase64, protocolo]);

  /* =======================
  DADOS DROPDOWN
  ======================= */
  const avariasItems = Object.keys(AVARIA_CAUSA).map((a) => ({
    label: a,
    value: a,
  }));

  function validarFormulario() {
    const novosErros = {};

    novosErros.cliente = validarCampo("cliente", form.cliente);
    novosErros.medida = validarCampo("medida", form.medida);
    novosErros.consultor = validarCampo("consultor", form.consultor);
    novosErros.dot =
      validarCampo("dot", form.dot) || validarSemanaAno(form.dot);
    novosErros.avaria = validarCampo("avaria", form.avaria);

    setErrors(novosErros);

    const temErro = Object.values(novosErros).some((e) => e);

    if (temErro) {
      Alert.alert(
        "Campos obrigatórios",
        "Existem campos obrigatórios que precisam ser preenchidos corretamente antes de continuar.",
      );
      return false;
    }

    return true;
  }

  function handleChange(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleCapture(foto) {
    setFotos((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        uri: foto.uri,
        base64: foto.base64,
      },
    ]);
  }

  function handleSemanaAnoChange(text) {
    const valor = text.replace(/\D/g, "").slice(0, 4);

    setForm((prev) => ({
      ...prev,
      dot: valor,
    }));

    if (valor.length === 4) {
      setErroSemanaAno(validarSemanaAno(valor));
    } else {
      setErroSemanaAno(null);
    }
  }

  function handlePlacaChange(valor) {
    const texto = valor.toUpperCase().replace(/[^A-Z0-9]/g, "");

    setForm((prev) => ({
      ...prev,
      placa: texto,
    }));

    if (texto.length === 0) {
      setErroPlaca(null);
      return;
    }
    setErroPlaca(validarPlaca(texto));
  }

  return (
    <Background overlayOpacity={0.9}>
      <TireLoading visible={gerandoPdf} size={140} />
      <SafeAreaView style={styles.safeArea}>
        <Header />
        <KeyboardAwareScrollView
          style={styles.page}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }}
          enableOnAndroid
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={220}
        >
          <View style={{ flex: 1 }}>
            {/* DADOS GERAIS */}
            <Section title="Dados Gerais">
  

              <ModernInput
                label="Nome de quem esta realizando o laudo"
                value={form.consultor}
                placeholder=""
                onBlur={() =>
                  handleChange("consultor", form.consultor.toUpperCase())
                }
                onChangeText={(v) => handleChange("consultor", v)}
                error={errors.consultor}
              />


            </Section>

            {/* DADOS DO PNEU */}
            <Section title="Dados do Pneu" style={styles.cards}>
              <View style={styles.containerItemsPrimary}>
                <ModernSelect
                  label="Medida do pneu"
                  value={valueMedidas}
                  sections={tireSections}
                  onSelect={(v) => {
                    setValueMedidas(v);
                    handleChange("medida", v);
                  }}
                  error={errors.medida}
                />
                <ModernSelect
                  label="Marca"
                  value={valueMarcas}
                  sections={marcasDePneus}
                  placeholder="Selecione a marca"
                  onSelect={(v) => {
                    setValueMarcas(v);
                    handleChange("marca", v);
                  }}
                  error={errors.marca}
                />
              </View>

              <View style={styles.containerItems}>
                <ModernInput
                  label="Modelo"
                  value={form.modelo}
                  onChangeText={(v) => handleChange("modelo", v)}
                  onBlur={() =>
                    handleChange("modelo", form.modelo.toUpperCase())
                  }
                />
                <ModernInput
                  label="Série / Fogo"
                  value={form.serie}
                  onBlur={() => handleChange("serie", form.serie.toUpperCase())}
                  onChangeText={(v) => handleChange("serie", v)}
                />
                <ModernInput
                  label="Desenho"
                  value={form.desenho}
                  onBlur={() =>
                    handleChange("desenho", form.desenho.toUpperCase())
                  }
                  onChangeText={(v) => handleChange("desenho", v)}
                />
              </View>

              <View style={styles.containerItems}>
                <ModernInput
                  label="Profundidade"
                  value={form.profundidade}
                  keyboardType="numeric"
                  onChangeText={(v) => handleChange("profundidade", v)}
                />
                <ModernInput
                  label="DOT"
                  value={form.dot}
                  onChangeText={handleSemanaAnoChange}
                  keyboardType="numeric"
                  maxLength={4}
                  error={erroSemanaAno || errors.dot}
                />
                <ModernInput
                  label="Placa"
                  value={form.placa}
                  onChangeText={handlePlacaChange}
                  autoCapitalize="characters"
                  maxLength={7}
                  error={erroPlaca || undefined}
                />
              </View>
            </Section>

            {/* AVALIAÇÃO */}
            <Section title="Avaliação">
              <StyledMultiSelect
                open={openAvaria}
                value={valueAvaria}
                items={avariasItems}
                setOpen={setOpenAvaria}
                setValue={setValueAvaria}
                multiple={true}
                error={errors.avaria}
              />
              {errors.avaria && (
                <Text style={styles.errorText}>{errors.avaria}</Text>
              )}
              <View style={styles.field}>
                <Text style={styles.label}>Causas Prováveis</Text>
                <View style={styles.readOnlyBox}>
                  <Text style={styles.readOnlyText}>
                    {causasAvaria || "Selecione uma ou mais avarias."}
                  </Text>
                </View>
              </View>

              <ModernInput
                label="Observações"
                value={form.observacoes}
                onChangeText={(v) => handleChange("observacoes", v)}
                multiline
              />
            </Section>

            {/* FOTOS */}
            <Section title="Fotos da Análise">
              <CameraCapture onCapture={handleCapture} />

              <View style={styles.imageGrid}>
                {fotos.map((foto) => (
                  <View key={foto.id} style={styles.previewBox}>
                    <Image source={{ uri: foto.uri }} style={styles.photo} />
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() =>
                        setFotos((prev) => prev.filter((f) => f.id !== foto.id))
                      }
                    >
                      <Text style={styles.removeText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </Section>

            {/* GERAR PDF */}
            <View style={styles.footer}>
              {protocolo && (
                <View style={{ opacity: 0 }}>
                  <QrCodeGenerator
                    value={`PROTOCOLO: ${protocolo}`}
                    onGenerated={setQrCodeBase64}
                  />
                </View>
              )}

              <TouchableOpacity
                style={[styles.button, gerandoPdf && styles.disabled]}
                disabled={gerandoPdf}
                activeOpacity={0.7}
                onPress={() => {
                  if (!validarFormulario()) return;
                  setProtocolo(gerarNumeroProtocolo());
                }}
              >
                {gerandoPdf ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <Text style={styles.buttonText}>Gerar PDF</Text>
                )}
              </TouchableOpacity>
            </View>
            {/* </ScrollView> */}
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </Background>
  );
}

/* =======================
   COMPONENTE SECTION
======================= */
function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.line} />
      {children}
    </View>
  );
}
