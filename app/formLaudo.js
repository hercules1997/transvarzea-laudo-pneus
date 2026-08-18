/* eslint-disable react-hooks/exhaustive-deps */

import * as FileSystem from "expo-file-system/legacy";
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

import { SafeAreaView } from "react-native-safe-area-context";

// =========================================================
// COMPONENTES
// =========================================================

import Background from "../src/components/backgroud";
import CameraCapture from "../src/components/CameraCapture";
import Header from "../src/components/Header";
import ModernInput from "../src/components/inputModern";
import ModernSelect from "../src/components/ModernSelect";
import QrCodeGenerator from "../src/components/QrCodeGenerator";
import StyledMultiSelect from "../src/components/MultiSelect";
import TireLoading from "../src/components/TireLoading";

// =========================================================
// DADOS
// =========================================================

import { AVARIA_CAUSA } from "../src/data/avarias";
import { marcasDePneus } from "../src/data/marcasPneus";
import { tireSections } from "../src/data/medidas";

// =========================================================
// SERVIÇOS
// =========================================================

import { gerarPdf } from "../src/services/gerarPdf";

// =========================================================
// TEMA
// =========================================================

import { colors } from "../src/theme";

// =========================================================
// UTILIDADES
// =========================================================

import gerarNumeroProtocolo from "../src/utils/gerarNumeroProtocolo";
import { salvarLaudo } from "../src/utils/laudosStorage";
import { validarSemanaAno } from "../src/utils/validacaoDot";
import validarPlaca from "../src/utils/validacaoPlaca";

// =========================================================
// VALIDAÇÃO
// =========================================================

import validarCampo from "../src/validator/validatorCamp";

// =========================================================
// ESTILOS
// =========================================================

import { styles } from "./styles/formLaudo.styles";

export default function FormLaudo() {
  const router = useRouter();

  const { duplicar, dados } = useLocalSearchParams();

  // =======================================================
  // FORM PRINCIPAL
  // =======================================================

  const [form, setForm] = useState({
    consultor: "",
    medida: "",
    marca: "",
    modelo: "",
    serie: "",
    profundidade: "",
    desenho: "",
    dot: "",
    placa: "",

    /*
     * Mantidos para compatibilidade
     * com laudos antigos.
     */
    avaria: "",
    causas: "",

    observacoes: "",
  });

  // =======================================================
  // ESTADOS GERAIS
  // =======================================================

  const [fotos, setFotos] = useState([]);

  const [protocolo, setProtocolo] = useState("");

  const [qrCodeBase64, setQrCodeBase64] = useState("");

  const [gerandoPdf, setGerandoPdf] = useState(false);

  // =======================================================
  // DROPDOWNS
  // =======================================================

  const [openAvaria, setOpenAvaria] = useState(false);

  const [valueMedidas, setValueMedidas] = useState(null);

  const [valueMarcas, setValueMarcas] = useState(null);

  // =======================================================
  // VALIDAÇÕES
  // =======================================================

  const [errors, setErrors] = useState({});

  const [erroSemanaAno, setErroSemanaAno] = useState(null);

  const [erroPlaca, setErroPlaca] = useState(null);

  // =======================================================
  // AVARIAS
  // =======================================================

  const [valueAvaria, setValueAvaria] = useState([]);

  const [causasAvaria, setCausasAvaria] = useState("");

  /*
   * Estrutura:
   *
   * [
   *   {
   *     avaria: "...",
   *     causa: "...",
   *     aparencia: "..."
   *   }
   * ]
   */
  const [avariasDetalhadas, setAvariasDetalhadas] = useState([]);

  // =======================================================
  // PERMISSÃO DA CÂMERA
  // =======================================================

  useEffect(() => {
    async function solicitarPermissaoCamera() {
      try {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();

        if (status !== "granted") {
          Alert.alert(
            "Permissão necessária",
            "A câmera precisa ser autorizada para realizar a análise.",
          );
        }
      } catch (error) {
        console.error("Erro ao solicitar permissão da câmera:", error);
      }
    }

    solicitarPermissaoCamera();
  }, []);

  // =======================================================
  // DUPLICAR LAUDO
  // =======================================================

  useEffect(() => {
    if (duplicar !== "true" || !dados) {
      return;
    }

    try {
      const laudo = JSON.parse(dados);

      // ---------------------------------------------------
      // DADOS PRINCIPAIS
      // ---------------------------------------------------

      setForm({
        consultor: laudo.consultor || "",

        medida: laudo.medida || "",

        marca: laudo.marca || "",

        modelo: laudo.modelo || "",

        serie: laudo.serie || "",

        desenho: laudo.desenho || "",

        profundidade: laudo.profundidade || "",

        dot: laudo.dot || "",

        placa: laudo.placa || "",

        avaria: laudo.avaria || "",

        causas: laudo.causas || "",

        observacoes: laudo.observacoes || "",
      });

      // ---------------------------------------------------
      // RECUPERA AVARIAS
      // ---------------------------------------------------

      if (
        Array.isArray(laudo.avariasDetalhadas) &&
        laudo.avariasDetalhadas.length > 0
      ) {
        /*
         * Laudo novo.
         *
         * Recuperamos diretamente
         * a estrutura detalhada.
         */

        const detalhes = laudo.avariasDetalhadas;

        setAvariasDetalhadas(detalhes);

        setValueAvaria(detalhes.map((item) => item.avaria).filter(Boolean));
      } else if (laudo.avaria) {
        /*
         * Compatibilidade com laudos
         * antigos.
         */

        const avariasArray = laudo.avaria
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);

        setValueAvaria(avariasArray);
      } else {
        setValueAvaria([]);
        setAvariasDetalhadas([]);
      }

      // ---------------------------------------------------
      // SELECTS
      // ---------------------------------------------------

      setValueMedidas(laudo.medida || null);

      setValueMarcas(laudo.marca || null);

      // ---------------------------------------------------
      // FOTOS
      // ---------------------------------------------------

      /*
       * As fotos do laudo duplicado
       * não são copiadas.
       */
      setFotos([]);

      // ---------------------------------------------------
      // LIMPA ERROS
      // ---------------------------------------------------

      setErrors({});
      setErroSemanaAno(null);
      setErroPlaca(null);
    } catch (error) {
      console.error("ERRO AO DUPLICAR LAUDO:", error);

      Alert.alert("Erro", "Não foi possível carregar os dados do laudo.");
    }
  }, [duplicar, dados]);

  // =======================================================
  // PROCESSAR AVARIAS
  // =======================================================

  useEffect(() => {
    /*
     * Nenhuma avaria selecionada.
     */
    if (!valueAvaria || valueAvaria.length === 0) {
      setCausasAvaria("");

      setAvariasDetalhadas([]);

      setForm((prev) => ({
        ...prev,
        avaria: "",
        causas: "",
      }));

      return;
    }

    /*
     * Monta as informações completas.
     */
    const detalhes = valueAvaria
      .map((avariaSelecionada) => {
        const dadosAvaria = AVARIA_CAUSA[avariaSelecionada];

        if (!dadosAvaria) {
          return null;
        }

        /*
         * Compatibilidade com
         * estrutura antiga:
         *
         * "AVARIA": "CAUSA"
         */
        if (typeof dadosAvaria === "string") {
          return {
            avaria: avariaSelecionada,

            causa: dadosAvaria,

            aparencia: "",
          };
        }

        /*
         * Estrutura nova:
         *
         * {
         *   causa: "...",
         *   aparencia: "..."
         * }
         */
        return {
          avaria: avariaSelecionada,

          causa: dadosAvaria.causa || "",

          aparencia: dadosAvaria.aparencia || "",
        };
      })
      .filter(Boolean);

    setAvariasDetalhadas(detalhes);

    /*
     * Texto de compatibilidade.
     */
    const textoCausas = detalhes
      .map((item) => {
        return `${item.avaria}\n${item.causa}`;
      })
      .join("\n\n");

    setCausasAvaria(textoCausas);

    /*
     * Atualiza o formulário.
     */
    setForm((prev) => ({
      ...prev,

      avaria: valueAvaria.join(", "),

      causas: textoCausas,
    }));

    console.log("AVARIAS SELECIONADAS:", valueAvaria);

    console.log("AVARIAS DETALHADAS:", detalhes);
  }, [valueAvaria]);

  // =======================================================
  // QUANDO O QR CODE FOR GERADO
  // =======================================================

  useEffect(() => {
    if (!qrCodeBase64 || !protocolo || !gerandoPdf) {
      return;
    }

    finalizarGeracaoPdf(qrCodeBase64);
  }, [qrCodeBase64, protocolo, gerandoPdf]);

  // =======================================================
  // FINALIZAR GERAÇÃO DO PDF
  // =======================================================

  async function finalizarGeracaoPdf(qrCode) {
    if (!qrCode || !protocolo || !gerandoPdf) {
      return;
    }

    try {
      console.log("================================");

      console.log("INICIANDO GERAÇÃO DO LAUDO");

      console.log("PROTOCOLO:", protocolo);

      console.log("FOTOS:", fotos.length);

      console.log("AVARIAS:", avariasDetalhadas.length);

      console.log("================================");

      // ---------------------------------------------------
      // GERA PDF
      // ---------------------------------------------------

      const laudo = await gerarPdf({
        numeroLaudo: protocolo,

        ...form,

        avariasDetalhadas,

        fotos,

        qrCode,
      });

      console.log("PDF GERADO:", laudo?.uri);

      // ---------------------------------------------------
      // VALIDA OBJETO RETORNADO
      // ---------------------------------------------------

      if (!laudo || typeof laudo !== "object") {
        throw new Error("O serviço de geração não retornou um laudo válido.");
      }

      if (!laudo.uri) {
        throw new Error("O caminho do PDF não foi retornado.");
      }

      // ---------------------------------------------------
      // CONFIRMA ARQUIVO
      // ---------------------------------------------------

      const arquivo = await FileSystem.getInfoAsync(laudo.uri);

      if (!arquivo.exists) {
        throw new Error(
          "O PDF foi gerado, mas o arquivo não foi encontrado no armazenamento.",
        );
      }

      console.log("ARQUIVO CONFIRMADO:", laudo.uri);

      // ---------------------------------------------------
      // SALVA NO ASYNC STORAGE
      // ---------------------------------------------------

      await salvarLaudo(laudo);

      console.log("LAUDO SALVO NO ASYNC STORAGE");

      // ---------------------------------------------------
      // CONFIRMA NOVAMENTE
      // ---------------------------------------------------

      const arquivoConfirmado = await FileSystem.getInfoAsync(laudo.uri);

      if (!arquivoConfirmado.exists) {
        throw new Error(
          "O arquivo deixou de estar disponível após o salvamento.",
        );
      }

      // ---------------------------------------------------
      // SUCESSO
      // ---------------------------------------------------

      Alert.alert("Laudo gerado", "O laudo foi gerado e salvo com sucesso.", [
        {
          text: "OK",
          onPress: () => {
            router.replace("/listLaudos");
          },
        },
      ]);
    } catch (error) {
      console.error("================================");

      console.error("ERRO AO FINALIZAR LAUDO");

      console.error(error);

      console.error("================================");

      Alert.alert(
        "Erro ao gerar laudo",
        error?.message || "Não foi possível gerar e salvar o laudo.",
      );
    } finally {
      setGerandoPdf(false);

      setProtocolo("");

      setQrCodeBase64("");
    }
  }

  // =======================================================
  // ITENS DO MULTISELECT
  // =======================================================

  const avariasItems = Object.keys(AVARIA_CAUSA).map((avaria) => ({
    label: avaria,
    value: avaria,
  }));

  // =======================================================
  // VALIDAR FORMULÁRIO
  // =======================================================

  function validarFormulario() {
    const novosErros = {};

    novosErros.medida = validarCampo("medida", form.medida);

    novosErros.consultor = validarCampo("consultor", form.consultor);

    novosErros.dot =
      validarCampo("dot", form.dot) || validarSemanaAno(form.dot);

    novosErros.avaria = validarCampo("avaria", form.avaria);

    setErrors(novosErros);

    const temErro = Object.values(novosErros).some((erro) => erro);

    if (temErro) {
      Alert.alert(
        "Campos obrigatórios",
        "Existem campos obrigatórios que precisam ser preenchidos corretamente antes de continuar.",
      );

      return false;
    }

    return true;
  }

  // =======================================================
  // ALTERAR CAMPO
  // =======================================================

  function handleChange(name, value) {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  // =======================================================
  // CAPTURAR FOTO
  // =======================================================

  function handleCapture(foto) {
    setFotos((prev) => {
      /*
       * Limite TOTAL de fotos.
       */
      if (prev.length >= 4) {
        Alert.alert(
          "Limite de fotos",
          "O laudo pode conter no máximo 4 fotos.",
        );

        return prev;
      }

      return [
        ...prev,

        {
          id: foto.id || Date.now().toString(),

          uri: foto.uri,
        },
      ];
    });
  }

  // =======================================================
  // ALTERAR DOT
  // =======================================================

  function handleSemanaAnoChange(text) {
    const valor = text.replace(/\D/g, "").slice(0, 4);

    setForm((prev) => ({
      ...prev,
      dot: valor,
    }));

    setErrors((prev) => ({
      ...prev,
      dot: "",
    }));

    if (valor.length === 4) {
      setErroSemanaAno(validarSemanaAno(valor));
    } else {
      setErroSemanaAno(null);
    }
  }

  // =======================================================
  // ALTERAR PLACA
  // =======================================================

  function handlePlacaChange(valor) {
    const texto = valor
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 7);

    setForm((prev) => ({
      ...prev,
      placa: texto,
    }));

    setErrors((prev) => ({
      ...prev,
      placa: "",
    }));

    if (texto.length === 0) {
      setErroPlaca(null);

      return;
    }

    setErroPlaca(validarPlaca(texto));
  }

  // =======================================================
  // INICIAR GERAÇÃO
  // =======================================================

  function iniciarGeracaoPdf() {
    /*
     * Evita duplo clique.
     */
    if (gerandoPdf) {
      return;
    }

    /*
     * Valida tudo primeiro.
     */
    if (!validarFormulario()) {
      return;
    }

    try {
      /*
       * Limpa QR anterior.
       */
      setQrCodeBase64("");

      /*
       * Gera protocolo.
       */
      const novoProtocolo = gerarNumeroProtocolo();

      console.log("NOVO PROTOCOLO:", novoProtocolo);

      /*
       * Ativa loading.
       */
      setGerandoPdf(true);

      /*
       * O QR Code será renderizado
       * automaticamente.
       */
      setProtocolo(novoProtocolo);
    } catch (error) {
      console.error("Erro ao iniciar geração:", error);

      setGerandoPdf(false);

      Alert.alert("Erro", "Não foi possível iniciar a geração do laudo.");
    }
  }

  // =======================================================
  // RENDER
  // =======================================================

  return (
    <Background overlayOpacity={0.9}>
      {/* =================================================
          LOADING
      ================================================= */}

      <TireLoading visible={gerandoPdf} size={140} />

      <SafeAreaView style={styles.safeArea}>
        {/* ===============================================
            HEADER
        =============================================== */}

        <Header />

        <KeyboardAwareScrollView
          style={styles.page}
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: 24,
          }}
          enableOnAndroid
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={220}
        >
          <View
            style={{
              flex: 1,
            }}
          >
            {/* =============================================
                DADOS GERAIS
            ============================================= */}

            <Section title="Dados Gerais">
              <ModernInput
                label="Nome de quem esta realizando o laudo"
                value={form.consultor}
                placeholder=""
                onBlur={() =>
                  handleChange("consultor", form.consultor.toUpperCase())
                }
                onChangeText={(value) => handleChange("consultor", value)}
                error={errors.consultor}
              />
            </Section>

            {/* =============================================
                DADOS DO PNEU
            ============================================= */}

            <Section title="Dados do Pneu">
              {/* MEDIDA / MARCA */}

              <View style={styles.containerItemsPrimary}>
                <ModernSelect
                  placeholder="Selecione a medida"
                  value={valueMedidas}
                  sections={tireSections}
                  onSelect={(value) => {
                    setValueMedidas(value);

                    handleChange("medida", value);
                  }}
                  error={errors.medida}
                />

                <ModernSelect
                  value={valueMarcas}
                  sections={marcasDePneus}
                  placeholder="Selecione a marca"
                  onSelect={(value) => {
                    setValueMarcas(value);

                    handleChange("marca", value);
                  }}
                  error={errors.marca}
                />
              </View>

              {/* MODELO / SÉRIE */}

              <View style={styles.containerItems}>
                <ModernInput
                  label="Modelo"
                  value={form.modelo}
                  onChangeText={(value) => handleChange("modelo", value)}
                  onBlur={() =>
                    handleChange("modelo", form.modelo.toUpperCase())
                  }
                />

                <ModernInput
                  label="Série / Fogo"
                  value={form.serie}
                  onBlur={() => handleChange("serie", form.serie.toUpperCase())}
                  onChangeText={(value) => handleChange("serie", value)}
                />
              </View>

              {/* DOT / DESENHO */}

              <View style={styles.containerItems}>
                <ModernInput
                  label="DOT"
                  value={form.dot}
                  onChangeText={handleSemanaAnoChange}
                  keyboardType="numeric"
                  maxLength={4}
                  error={erroSemanaAno || errors.dot}
                />

                <ModernInput
                  label="Desenho"
                  value={form.desenho}
                  onBlur={() =>
                    handleChange("desenho", form.desenho.toUpperCase())
                  }
                  onChangeText={(value) => handleChange("desenho", value)}
                />
              </View>

              {/* PROFUNDIDADE / PLACA */}

              <View style={styles.containerItems}>
                <ModernInput
                  label="Profundidade"
                  value={form.profundidade}
                  keyboardType="numeric"
                  onChangeText={(value) => handleChange("profundidade", value)}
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

            {/* =============================================
                AVALIAÇÃO
            ============================================= */}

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

              {/* =========================================
                  AVARIAS DETALHADAS
              ========================================= */}

              <View style={styles.field}>
                <Text style={styles.label}>Avaliação das Avarias</Text>

                {avariasDetalhadas.length === 0 ? (
                  <View style={styles.readOnlyBox}>
                    <Text style={styles.readOnlyText}>
                      Selecione uma ou mais avarias.
                    </Text>
                  </View>
                ) : (
                  <View style={styles.avariasContainer}>
                    {avariasDetalhadas.map((item, index) => (
                      <View key={item.avaria} style={styles.avariaCard}>
                        {/* NÚMERO */}

                        <Text style={styles.avariaTitulo}>
                          {String(index + 1).padStart(2, "0")} AVARIA
                        </Text>

                        {/* AVARIA */}

                        <Text style={styles.avariaNome}>{item.avaria}</Text>

                        {/* CAUSA */}

                        <Text style={styles.avariaSubtitulo}>Causa:</Text>

                        <Text style={styles.avariaDescricao}>
                          {item.causa || "Causa não cadastrada."}
                        </Text>

                        {/* APARÊNCIA */}

                        <Text style={styles.avariaSubtitulo}>Aparência:</Text>

                        <Text style={styles.avariaDescricao}>
                          {item.aparencia || "Aparência não cadastrada."}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>

              {/* =========================================
                  OBSERVAÇÕES
              ========================================= */}

              <ModernInput
                label="Observações: ex.. quantidade de vida"
                value={form.observacoes}
                placeholder=""
                onChangeText={(value) => handleChange("observacoes", value)}
                multiline
              />
            </Section>

            {/* =============================================
                FOTOS
            ============================================= */}

            <Section title="Fotos da Análise">
              <CameraCapture onCapture={handleCapture} />

              <View style={styles.imageGrid}>
                {fotos.map((foto) => (
                  <View key={foto.id} style={styles.previewBox}>
                    <Image
                      source={{
                        uri: foto.uri,
                      }}
                      style={styles.photo}
                    />

                    <TouchableOpacity
                      style={styles.removeButton}
                      disabled={gerandoPdf}
                      onPress={() =>
                        setFotos((prev) =>
                          prev.filter((fotoAtual) => fotoAtual.id !== foto.id),
                        )
                      }
                    >
                      <Text style={styles.removeText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>

              {/* CONTADOR */}

              <Text
                style={{
                  textAlign: "center",
                  marginTop: 8,
                  opacity: 0.7,
                }}
              >
                {fotos.length}/4 fotos
              </Text>
            </Section>

            {/* =============================================
                GERAR PDF
            ============================================= */}

            <View style={styles.footer}>
              {/* =========================================
                  QR CODE
              ========================================= */}

              {protocolo && (
                <View
                  style={{
                    position: "absolute",
                    width: 1,
                    height: 1,
                    opacity: 0,
                    overflow: "hidden",
                  }}
                >
                  <QrCodeGenerator
                    value={`PROTOCOLO: ${protocolo}`}
                    onGenerated={setQrCodeBase64}
                  />
                </View>
              )}

              {/* =========================================
                  BOTÃO
              ========================================= */}

              <TouchableOpacity
                style={[styles.button, gerandoPdf && styles.disabled]}
                disabled={gerandoPdf}
                activeOpacity={0.7}
                onPress={iniciarGeracaoPdf}
              >
                {gerandoPdf ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <Text style={styles.buttonText}>Gerar PDF</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </Background>
  );
}

// =========================================================
// SECTION
// =========================================================

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.line} />

      {children}
    </View>
  );
}
