

import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE = "@laudos";

/**
 * Busca todos os laudos.
 */
export async function buscarLaudos() {
  try {
    const dados = await AsyncStorage.getItem(CHAVE);

    if (!dados) {
      return [];
    }

    const parsed = JSON.parse(dados);

    if (!Array.isArray(parsed)) {
      console.warn("AsyncStorage @laudos não contém uma lista válida.");

      return [];
    }

    return parsed;
  } catch (error) {
    console.error("Erro ao buscar laudos:", error);

    throw new Error("Não foi possível acessar os laudos salvos.");
  }
}

/**
 * Salva toda a lista.
 */
export async function salvarLaudos(lista) {
  try {
    if (!Array.isArray(lista)) {
      throw new Error("A lista de laudos precisa ser um array.");
    }

    const json = JSON.stringify(lista);

    await AsyncStorage.setItem(CHAVE, json);

    /*
     * Confirma que realmente foi salvo.
     */
    const confirmacao = await AsyncStorage.getItem(CHAVE);

    if (!confirmacao) {
      throw new Error("O armazenamento não confirmou a gravação.");
    }

    return true;
  } catch (error) {
    console.error("Erro ao salvar laudos:", error);

    throw error;
  }
}

/**
 * Adiciona um único laudo.
 */
export async function adicionarLaudo(novoLaudo) {
  try {
    if (!novoLaudo || typeof novoLaudo !== "object") {
      throw new Error("Laudo inválido.");
    }

    const laudos = await buscarLaudos();

    /*
     * O mais recente fica primeiro.
     */
    const novos = [novoLaudo, ...laudos];

    await salvarLaudos(novos);

    return novoLaudo;
  } catch (error) {
    console.error("Erro ao adicionar laudo:", error);

    throw error;
  }
}

/**
 * Compatibilidade com código antigo.
 */
export async function salvarLaudo(laudo) {
  return adicionarLaudo(laudo);
}

/**
 * Remove um ou vários laudos.
 */
export async function removerLaudos(ids) {
  try {
    const laudos = await buscarLaudos();

    const novos = laudos.filter((laudo) => !ids.includes(laudo.id));

    await salvarLaudos(novos);

    return novos;
  } catch (error) {
    console.error("Erro ao remover laudos:", error);

    throw error;
  }
}