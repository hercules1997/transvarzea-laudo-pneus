
import * as FileSystem from "expo-file-system/legacy";
import * as Print from "expo-print";


import { criarDataFormatada } from "../utils/formatDate";
import { logoBase64 } from "../utils/logoBase64";

function escapeHtml(valor) {
  if (valor === null || valor === undefined) {
    return "";
  }

  return String(valor)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatarTexto(valor) {
  if (valor === null || valor === undefined) {
    return "";
  }

  return escapeHtml(valor).replace(/\r\n/g, "<br>").replace(/\n/g, "<br>");
}

/**
 * Converte uma imagem local para Base64
 * somente no momento da geração do PDF.
 */
async function imagemParaBase64(uri) {
  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });

  return `data:image/jpeg;base64,${base64}`;
}

/**
 * Prepara as fotos para o PDF.
 */
async function prepararFotos(fotos) {
  if (!Array.isArray(fotos) || fotos.length === 0) {
    return [];
  }

  const resultado = [];

  for (const foto of fotos) {
    if (!foto?.uri) {
      continue;
    }

    try {
      const info = await FileSystem.getInfoAsync(foto.uri);

      if (!info.exists) {
        console.warn("Foto não encontrada:", foto.uri);

        continue;
      }

      const base64 = await imagemParaBase64(foto.uri);

      resultado.push({
        ...foto,
        base64,
      });
    } catch (error) {
      console.error("Erro ao processar foto:", error);

      throw new Error("Não foi possível preparar uma das fotos para o PDF.");
    }
  }

  return resultado;
}

function gerarHtmlAvarias(
  avariasDetalhadas = [],
  avariaAntiga = "",
  causasAntigas = "",
) {
  if (Array.isArray(avariasDetalhadas) && avariasDetalhadas.length > 0) {
    return avariasDetalhadas
      .map((item, index) => {
        const numero = String(index + 1).padStart(2, "0");

        return `
          <div class="avariaCard">

            <div class="avariaNumero">
              ${numero} - AVARIA:
            </div>

            <div class="avariaNome">
              ${escapeHtml(item?.avaria)}
            </div>

            <div class="avariaSubtitulo">
              Causa:
            </div>

            <div class="avariaTexto">
              ${item?.causa ? formatarTexto(item.causa) : "Não informada."}
            </div>

            <div class="avariaSubtitulo">
              Aparência:
            </div>

            <div class="avariaTexto">
              ${
                item?.aparencia
                  ? formatarTexto(item.aparencia)
                  : "Não informada."
              }
            </div>

          </div>
        `;
      })
      .join("");
  }

  if (avariaAntiga) {
    return `
      <div class="avariaCard">

        <div class="avariaNumero">
          01 - AVARIA:
        </div>

        <div class="avariaNome">
          ${escapeHtml(avariaAntiga)}
        </div>

        <div class="avariaSubtitulo">
          Causa:
        </div>

        <div class="avariaTexto">
          ${causasAntigas ? formatarTexto(causasAntigas) : "Não informada."}
        </div>

        <div class="avariaSubtitulo">
          Aparência:
        </div>

        <div class="avariaTexto">
          Não informada.
        </div>

      </div>
    `;
  }

  return `
    <div class="avariaVazia">
      Nenhuma avaria informada.
    </div>
  `;
}

/**
 * Gera o PDF.
 *
 * IMPORTANTE:
 * Esta função agora somente:
 *
 * 1. prepara fotos;
 * 2. cria PDF;
 * 3. move arquivo;
 * 4. confirma existência;
 * 5. retorna o objeto completo do laudo.
 *
 * O FormLaudo será responsável pelo salvamento.
 */
export async function gerarPdf(data) {
  try {
    const {
      numeroLaudo,
      consultor,
      medida,
      marca,
      modelo,
      serie,
      desenho,
      profundidade,
      dot,
      placa,
      avaria,
      causas,
      avariasDetalhadas = [],
      observacoes,
      fotos = [],
      qrCode,
    } = data;

    if (!numeroLaudo) {
      throw new Error("Número do laudo não informado.");
    }

    /*
     * Verifica fotos antes de montar HTML.
     */
    const fotosProcessadas = await prepararFotos(fotos);

    /*
     * Pasta dos laudos.
     */
    const pastaLaudos = FileSystem.documentDirectory + "laudos/";

    await FileSystem.makeDirectoryAsync(pastaLaudos, {
      intermediates: true,
    });

    /*
     * HTML das avarias.
     */
    const htmlAvarias = gerarHtmlAvarias(avariasDetalhadas, avaria, causas);

    /*
     * HTML.
     */
    const html = `
<!DOCTYPE html>

<html>

<head>

<meta charset="utf-8" />

<style>

@page {
  size: A4;
  margin: 10mm;
}

body {
  font-family: Arial, sans-serif;
  font-size: 12px;
  color: #000;
  margin: 0;
  padding: 0;
}

h1,
h2,
h3 {
  margin: 4px 0;
}

.section {
  margin-bottom: 14px;
  page-break-inside: avoid;
}

.line {
  border-bottom: 1px solid #000;
  margin: 6px 0;
}

.containerPneu {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.contentPneu {
  width: 48%;
}

.imageQrcode {
  width: 80px;
  height: 80px;
}

.numeroLaudo {
  text-align: right;
  font-size: 11px;
  margin: 3px 0;
}

.avariaCard {
  border: 1px solid #999;
  border-radius: 5px;
  padding: 10px;
  margin-top: 10px;
  margin-bottom: 10px;
  page-break-inside: avoid;
}

.avariaNumero {
  font-size: 12px;
  font-weight: bold;
  margin-bottom: 4px;
}

.avariaNome {
  font-size: 12px;
  font-weight: bold;
  line-height: 1.4;
  margin-bottom: 8px;
}

.avariaSubtitulo {
  font-size: 11px;
  font-weight: bold;
  margin-top: 6px;
  margin-bottom: 2px;
}

.avariaTexto {
  font-size: 11px;
  line-height: 1.45;
  text-align: justify;
}

.avariaVazia {
  border: 1px solid #999;
  padding: 10px;
  margin-top: 8px;
}

.containerImage {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.sectionImage {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border: 1px solid #000;
}

.observacoes {
  font-size: 11px;
  line-height: 1.5;
  text-align: justify;
}

</style>

</head>

<body>

<table
  width="100%"
  style="margin-bottom:15px;"
>

<tr>

<td width="25%">

<img
  src="${logoBase64}"
  style="width:120px;"
/>

</td>

<td
  width="50%"
  style="text-align:center;"
>

<h1>
Laudo Técnico de Descarte
</h1>

<h2>
TRANSPORTADORA TRANSVÁRZEA LTDA.
</h2>

<h3>
CNPJ: 54.764.337/0001-02
</h3>

<p>
Rod Adail Eduardo Gut, 980,
Mursa, Várzea Paulista / SP
13226-400
</p>

</td>

<td
  width="25%"
  align="right"
>

${
  qrCode
    ? `
      <img
        src="${qrCode}"
        class="imageQrcode"
      />

      <p
        style="
          font-size:10px;
          margin:2px 0;
        "
      >
        QR Code de Validação
      </p>
    `
    : ""
}

</td>

</tr>

</table>

<p class="numeroLaudo">

<strong>Nº:</strong>

${escapeHtml(numeroLaudo)}

</p>

<p class="numeroLaudo">

<strong>Data do Laudo:</strong>

${escapeHtml(criarDataFormatada())}

</p>

<div class="section">

<h3>
Dados Gerais
</h3>

<div class="line"></div>

<p>
<strong>Avaliador:</strong>

${escapeHtml(consultor)}

</p>

</div>

<div class="section">

<h3>
Dados do Pneu
</h3>

<div class="line"></div>

<div class="containerPneu">

<div class="contentPneu">

<p>
<strong>Medida:</strong>
${escapeHtml(medida)}
</p>

<p>
<strong>Marca:</strong>
${escapeHtml(marca)}
</p>

<p>
<strong>Modelo:</strong>
${escapeHtml(modelo)}
</p>

<p>
<strong>Desenho:</strong>
${escapeHtml(desenho)}
</p>

</div>

<div class="contentPneu">

<p>
<strong>Profundidade:</strong>
${escapeHtml(profundidade)}
</p>

<p>
<strong>Série/Fogo:</strong>
${escapeHtml(serie)}
</p>

<p>
<strong>DOT:</strong>
${escapeHtml(dot)}
</p>

<p>
<strong>Placa:</strong>
${escapeHtml(placa)}
</p>

</div>

</div>

</div>

<div class="section">

<h3>
Avaliação
</h3>

<div class="line"></div>

${htmlAvarias}

<div style="margin-top:12px;">

<p>
<strong>Observações:</strong>
</p>

<div class="observacoes">

${observacoes ? formatarTexto(observacoes) : "Nenhuma observação."}

</div>

</div>

</div>

<div class="section">

<h3>
Fotos da Análise
</h3>

<div class="line"></div>

${
  fotosProcessadas.length > 0
    ? `
      <div class="containerImage">

      ${fotosProcessadas
        .map(
          (foto) => `
            <img
              src="${foto.base64}"
              class="sectionImage"
            />
          `,
        )
        .join("")}

      </div>
    `
    : `
      <p>
        Nenhuma foto foi adicionada.
      </p>
    `
}

</div>
<footer><a href="https://new-vipal-prd.s3.sa-east-1.amazonaws.com/vipal2024/downloads/4emZar9S9DbIOhU3nBe7B82WkHI93pMDKR6xSGZB.pdf" target="_blank">Acessee o guia de danos da Vipal</a> </footer>
</body>

</html>
`;

    /*
     * Gera PDF.
     */
    const resultado = await Print.printToFileAsync({
      html,
    });

    if (!resultado?.uri) {
      throw new Error("O sistema não retornou o arquivo PDF.");
    }

    /*
     * Nome.
     */
    const nomeArquivo = `TRANSVARZEA_LAUDO_DESCARTE_${numeroLaudo}.pdf`
      .replace(/\s+/g, "_")
      .toUpperCase();

    const novoCaminho = pastaLaudos + nomeArquivo;

    /*
     * Move.
     */
    await FileSystem.moveAsync({
      from: resultado.uri,
      to: novoCaminho,
    });

    /*
     * CONFIRMA O ARQUIVO.
     */
    const arquivo = await FileSystem.getInfoAsync(novoCaminho);

    if (!arquivo.exists) {
      throw new Error(
        "O PDF foi gerado, mas não foi encontrado no armazenamento.",
      );
    }

    /*
     * Retorna OBJETO completo.
     */
    return {
      id: numeroLaudo,

      uri: novoCaminho,

      data: new Date().toISOString(),

      consultor,
      medida,
      marca,
      modelo,
      serie,
      desenho,
      profundidade,
      dot,
      placa,

      avaria,
      causas,

      avariasDetalhadas,

      observacoes,
    };
  } catch (error) {
    console.error("ERRO INTERNO AO GERAR PDF:", error);

    throw error;
  }
}
