export default function validarCampo(nome, valor) {
  if (!valor || valor.toString().trim() === "") {
    return "Campo obrigatório";
  }
  return "";
}
