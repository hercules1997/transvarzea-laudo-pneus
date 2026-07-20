import * as FileSystem from "expo-file-system/legacy";
import * as Print from "expo-print";
import { logoBase64 } from "../utils/logoBase64";
import { criarDataFormatada } from "../utils/formatDate";

export async function gerarPdfDescarte(dados) {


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

    .header {
      border: 1px solid #000;
      padding: 6px;
      text-align: center;
    }
      .numeroLaudo {
      text-align: right;
      font-size: 11px;
    }

    .imageQrcode {
      width: 80px;
      height: 80px;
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
        <h2>FM PNEUS LTDA </h2>
        <h3>CNPJ: 81.374.845/0001-97</h3>
        <p>Rua São José dos Campos, 230 - Distrito Industrial</p>
      </td>


    </tr>
  </table>


  <p class="numeroLaudo"><strong>Data do Laudo: ${criarDataFormatada()}</strong> </p>

  <p><strong>Empresa:</strong> ${dados.empresa}</p>
  <p><strong>Soicitante:</strong> ${dados.solicitante}</p>
  <p><strong>Consultor:</strong> ${dados.consultor}</p>


  <table  style="
        width: 100%;
         border-collapse: collapse;
         margin-top: 16px;
        font-size: 12px;
         align-items: center;
        justify-content: center">
    <thead>

      <tr style="background-color: #767676ff; color: #fff">
        <th class="header">Placa</th>
        <th class="header">Medida</th>
        <th class="header">Marca</th>
        <th class="header">Fogo</th>
        <th class="header">DOT</th>
        <th class="header">Causa</th>
      </tr>
      ${dados.itens
        .map(
          (i) => `
      <tr>
        <td class="header">${i.placa}</td>
        <td class="header">${i.medida}</td>
        <td class="header">${i.marca}</td>
        <td class="header">${i.fogo}</td>
        <td class="header">${i.dot}</td>
        <td class="header">${i.causa}</td>
      </tr>
      `
        )
        .join("")}
  </table>
</body>

</html>
  `;

  const { uri } = await Print.printToFileAsync({ html });

  const novoUri =
    FileSystem.documentDirectory + `laudo-descarte-${Date.now()}.pdf`;
  await FileSystem.moveAsync({ from: uri, to: novoUri });

  return novoUri;
}
