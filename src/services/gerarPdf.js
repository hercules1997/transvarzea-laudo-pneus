import * as FileSystem from "expo-file-system/legacy";
import * as Print from "expo-print";
import { buscarLaudos, salvarLaudos } from "../utils/laudosStorage";

import { criarDataFormatada } from "../utils/formatDate";
import { logoBase64 } from "../utils/logoBase64";

function normalizarNome(nome = "") {
  return nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .replace(/\s+/g, "_")
    .toUpperCase();
}

export async function gerarPdf(data) {
  try {
    const {
      numeroLaudo,
      unidade,
      cliente,
      solicitante,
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
      observacoes,
      fotos = [],
      qrCode,
    } = data;

    const pastaLaudos = FileSystem.documentDirectory + "laudos/";

    await FileSystem.makeDirectoryAsync(pastaLaudos, { intermediates: true });

    // const caminhoPdf = pastaLaudos + nomeArquivo;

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
    }

    h1, h2, h3 {
      margin: 4px 0;
         align-items: center;
         justfy-content: center;
      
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
    }

    .contentPneu {
      width: 48%;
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

    .imageQrcode {
      width: 80px;
      height: 80px;
    }

    .numeroLaudo {
      text-align: right;
      font-size: 11px;
    }
  </style>
</head>

<body>

<table width="100%" style="margin-bottom: 15px;">
  <tr>
    <td width="25%">
      <img src="${logoBase64}" style="width:120px;" />
    </td>

    <td width="50%" style="text-align:center;">
      <h1>Laudo Técnico de Descarte</h1>
      <h2>FM PNEUS LTDA - ${unidade}</h2>
      <h3>CNPJ: 81.374.845/0001-97</h3>
      <p>Rua São José dos Campos, 230 - Distrito Industrial</p>
    </td>

    <td width="25%" align="right">
      <img src="${qrCode}" class="imageQrcode" />
      <p style="font-size:10px;">QR Code de Validação</p>
    </td>
  </tr>
</table>

<p class="numeroLaudo"><strong>Nº:</strong> ${numeroLaudo}</p>
<p class="numeroLaudo"><strong>Data do Laudo: ${criarDataFormatada()}</strong> </p>

<div class="section">
  <h3>Dados Gerais</h3>
  <div class="line"></div>
  <p><strong>Cliente:</strong> ${cliente}</p>
  <p><strong>Solicitante:</strong> ${solicitante}</p>
  <p><strong>Consultor:</strong> ${consultor}</p>
</div>

<div class="section">
  <h3>Dados do Pneu</h3>
  <div class="line"></div>
  <div class="containerPneu">
    <div class="contentPneu">
      <p><strong>Medida:</strong> ${medida}</p>
      <p><strong>Marca:</strong> ${marca}</p>
      <p><strong>Modelo:</strong> ${modelo}</p>
      <p><strong>Desenho:</strong> ${desenho}</p>
      </div>
      <div class="contentPneu">
      <p><strong>Profundidade:</strong> ${profundidade}</p>
      <p><strong>Série/Fogo:</strong> ${serie}</p>
      <p><strong>DOT:</strong> ${dot}</p>
      <p><strong>Placa:</strong> ${placa}</p>
    </div>
  </div>
</div>

<div class="section">
  <h3>Avaliação</h3>
  <div class="line"></div>
  <p><strong>Avaria:</strong> ${avaria}</p>
  <p><strong>Causas Prováveis:</strong> ${causas}</p>
  <p><strong>Observações:</strong> ${observacoes}</p>
</div>

<div class="section">
  <h3>Fotos da Análise</h3>
  <div class="line"></div>
  <div class="containerImage">
    ${fotos
      .map((foto) => `<img src="${foto.base64}" class="sectionImage" />`)
      .join("")}

  </div>
</div>

</body>
</html>
`;

    // ✅ Nome correto do arquivo
    const nomeCliente = normalizarNome(cliente);
    // const nomeArquivo = `${nomeCliente}_${numeroLaudo}.pdf`;

    const { uri } = await Print.printToFileAsync({ html });

    const nomeArquivo = `${nomeCliente}LAUDO_${numeroLaudo}.pdf`
      .replace(/\s+/g, "_")
      .toUpperCase();

    const novoCaminho = FileSystem.documentDirectory + nomeArquivo;

    await FileSystem.moveAsync({
      from: uri,
      to: novoCaminho,
    });

    // 🔹 SALVA NA LISTA
    const laudosExistentes = await buscarLaudos();

    const novoLaudo = {
      id: numeroLaudo,
      uri: novoCaminho,
      data: new Date().toISOString(),

      // 🔹 dados do formulário
      unidade,
      cliente,
      solicitante,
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
      observacoes,
    };

    await salvarLaudos([...laudosExistentes, novoLaudo]);

    // 🔹 RETORNA O CAMINHO (IMPORTANTE)
    return novoCaminho;
  } catch (error) {
    console.error("Erro ao gerar PDF:", error);
  }
}
