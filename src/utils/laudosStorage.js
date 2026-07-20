import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE = "@laudos";

export async function buscarLaudos() {
  const dados = await AsyncStorage.getItem(CHAVE);
  return dados ? JSON.parse(dados) : [];
}

export async function salvarLaudos(lista) {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(lista));
}

/**
 * SALVA UM ÚNICO LAUDO (append)
 */
export async function salvarLaudo(laudo) {
  const laudos = await buscarLaudos();
  const novos = [...laudos, laudo];
  await salvarLaudos(novos);
}


/* 🔹 ADICIONAR UM NOVO LAUDO */
export async function adicionarLaudo(novoLaudo) {
  const laudos = await buscarLaudos();
  laudos.unshift(novoLaudo);
  await salvarLaudos(laudos);
}

/* 🔹 REMOVER UM OU VÁRIOS LAUDOS */
export async function removerLaudos(ids) {
  const laudos = await buscarLaudos();
  const novos = laudos.filter((l) => !ids.includes(l.id));
  await salvarLaudos(novos);
}
