export function validarSemanaAno(valor) {
  // Deve ter exatamente 4 dígitos numéricos
  if (!/^\d{4}$/.test(valor)) {
    return "Informe exatamente 4 números (SSAA)";
  }

  const semana = parseInt(valor.substring(0, 2), 10);
  const ano = parseInt(valor.substring(2, 4), 10);

  // Semana válida (01 a 53)
  if (semana < 1 || semana > 53) {
    return "Semana inválida (01 a 53)";
  }

  // Ano atual (últimos 2 dígitos)
  const anoAtual = new Date().getFullYear() % 100;

  if (ano > anoAtual) {
    return "Ano não pode ser maior que o ano atual";
  }

  return null; // válido
}
