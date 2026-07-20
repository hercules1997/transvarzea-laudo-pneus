export default function validarPlaca(valor) {
  if (!valor) return "Placa é obrigatória";

  const placa = valor.toUpperCase().replace(/[^A-Z0-9]/g, "");

  const regexAntiga = /^[A-Z]{3}[0-9]{4}$/;
  const regexMercosul = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;

  if (!regexAntiga.test(placa) && !regexMercosul.test(placa)) {
    return "Placa inválida (padrão brasileiro)";
  }

  return "";
}
