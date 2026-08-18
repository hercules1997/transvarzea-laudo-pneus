function obterData(data = new Date()) {
  return data instanceof Date ? data : new Date(data);
}

function formatarNumero(numero) {
  return String(numero).padStart(2, "0");
}

/**
 * Formata:
 * 21/07/2026 - 15:42h
 */
export function formatarData(data) {

  const date = obterData(data);

  const dia = formatarNumero(date.getDate());
  const mes = formatarNumero(date.getMonth() + 1);
  const ano = date.getFullYear();

  const horas = formatarNumero(date.getHours());
  const minutos = formatarNumero(date.getMinutes());

  return `${dia}/${mes}/${ano} - ${horas}:${minutos}h`;
}

/**
 * Retorna a data atual formatada
 */
export function criarDataFormatada() {
  return formatarData();
}

/**
 * Formata para nome de arquivo:
 * 21_07_2026
 */
export function formatarDataArquivo(data = new Date()) {
  const date = obterData(data);

  const dia = formatarNumero(date.getDate());
  const mes = formatarNumero(date.getMonth() + 1);
  const ano = date.getFullYear();

  return `${dia}_${mes}_${ano}`;
}

/**
 * Nome simples do ZIP
 * laudos_21_07_2026.zip
 */
export function gerarNomeZip(data = new Date()) {
  return `laudos_${formatarDataArquivo(data)}.zip`;
}

/**
 * Nome completo do ZIP
 * laudos_21_07_2026_15_42_08.zip
 */
export function gerarNomeZipCompleto(data = new Date()) {
  const date = obterData(data);

  const horas = formatarNumero(date.getHours());
  const minutos = formatarNumero(date.getMinutes());
  const segundos = formatarNumero(date.getSeconds());

  return `laudos_${formatarDataArquivo(date)}_${horas}_${minutos}_${segundos}.zip`;
}