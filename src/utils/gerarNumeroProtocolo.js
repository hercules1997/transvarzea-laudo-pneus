function gerarNumeroProtocolo() {
  const agora = new Date();

  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");

  const numeroAleatorio = Math.floor(1000 + Math.random() * 9000);

  return `${ano}${mes}${dia}${numeroAleatorio}`;
}

export default gerarNumeroProtocolo;
