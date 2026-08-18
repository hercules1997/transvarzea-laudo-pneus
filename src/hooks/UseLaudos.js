import { useMemo, useState } from "react";

export default function useLaudos(listaInicial = []) {
  const [laudos, setLaudos] = useState(listaInicial);

  const [pesquisa, setPesquisa] = useState("");

  const [ordenacao, setOrdenacao] = useState("recentes");

  const [filtros, setFiltros] = useState({
    numero: "",
    consultor: "",
    cliente: "",
    placa: "",
    marca: "",
    medida: "",
    avaria: "",
    data: "",
  });

  const [selecionados, setSelecionados] = useState(new Set());

  const [modoSelecao, setModoSelecao] = useState(false);

  function limparFiltros() {
    setFiltros({
      numero: "",
      consultor: "",
      cliente: "",
      placa: "",
      marca: "",
      medida: "",
      avaria: "",
      data: "",
    });
  }

  function selecionar(uri) {
    setSelecionados((prev) => {
      const novo = new Set(prev);

      if (novo.has(uri)) {
        novo.delete(uri);
      } else {
        novo.add(uri);
      }

      if (novo.size === 0) {
        setModoSelecao(false);
      }

      return novo;
    });
  }

  function entrarModoSelecao(uri) {
    if (!modoSelecao) {
      setModoSelecao(true);
    }

    selecionar(uri);
  }

  function limparSelecao() {
    setSelecionados(new Set());
    setModoSelecao(false);
  }

  function selecionarTodos() {
    if (selecionados.size === laudos.length) {
      limparSelecao();
      return;
    }

    setSelecionados(new Set(laudos.map((l) => l.uri)));
    setModoSelecao(true);
  }

  const laudosFiltrados = useMemo(() => {
    const texto = pesquisa.toLowerCase().trim();

    let lista = [...laudos];

    lista = lista.filter((item) => {
      const dados = item.dados ?? item;

      const consulta = [
        item.id,
        item.data,
        dados.consultor,
        dados.cliente,
        dados.empresa,
        dados.placa,
        dados.marca,
        dados.modelo,
        dados.medida,
        dados.avaria,
      ]
        .join(" ")
        .toLowerCase();

      if (texto && !consulta.includes(texto)) {
        return false;
      }

      if (filtros.numero && !String(item.id).includes(filtros.numero))
        return false;

      if (
        filtros.consultor &&
        !(dados.consultor || "")
          .toLowerCase()
          .includes(filtros.consultor.toLowerCase())
      )
        return false;

      if (
        filtros.cliente &&
        !(dados.cliente || "")
          .toLowerCase()
          .includes(filtros.cliente.toLowerCase())
      )
        return false;

      if (
        filtros.placa &&
        !(dados.placa || "").toLowerCase().includes(filtros.placa.toLowerCase())
      )
        return false;

      if (
        filtros.marca &&
        !(dados.marca || "").toLowerCase().includes(filtros.marca.toLowerCase())
      )
        return false;

      if (
        filtros.medida &&
        !(dados.medida || "")
          .toLowerCase()
          .includes(filtros.medida.toLowerCase())
      )
        return false;

      if (
        filtros.avaria &&
        !(dados.avaria || "")
          .toLowerCase()
          .includes(filtros.avaria.toLowerCase())
      )
        return false;

      if (filtros.data && !(item.data || "").includes(filtros.data))
        return false;

      return true;
    });

    switch (ordenacao) {
      case "antigos":
        lista.sort((a, b) => new Date(a.data) - new Date(b.data));
        break;

      case "numero":
        lista.sort((a, b) => Number(a.id) - Number(b.id));
        break;

      case "cliente":
        lista.sort((a, b) => {
          const ca = (a.dados?.cliente || a.cliente || "").toLowerCase();

          const cb = (b.dados?.cliente || b.cliente || "").toLowerCase();

          return ca.localeCompare(cb);
        });
        break;

      default:
        lista.sort((a, b) => new Date(b.data) - new Date(a.data));
    }

    return lista;
  }, [laudos, pesquisa, filtros, ordenacao]);

  return {
    laudos,
    setLaudos,

    pesquisa,
    setPesquisa,

    filtros,
    setFiltros,

    limparFiltros,

    ordenacao,
    setOrdenacao,

    laudosFiltrados,

    selecionados,
    modoSelecao,

    selecionar,
    selecionarTodos,
    limparSelecao,
    entrarModoSelecao,
  };
}
