import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import { colors } from "../../theme";

export default function FilterModal({
  visible,
  onClose,

  filtros,
  setFiltros,

  onApply,
  onClear,
}) {
  function alterar(campo, valor) {
    setFiltros((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  }

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Filtros</Text>

            <TouchableOpacity onPress={onClose}>
              <MaterialCommunityIcons
                name="close"
                size={28}
                color={colors.text.black}
              />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Campo
              titulo="Número do Laudo"
              valor={filtros.numero}
              onChange={(v) => alterar("numero", v)}
            />

    

            <Campo
              titulo="Placa"
              valor={filtros.placa}
              onChange={(v) => alterar("placa", v)}
            />

            <Campo
              titulo="Marca"
              valor={filtros.marca}
              onChange={(v) => alterar("marca", v)}
            />

            <Campo
              titulo="Medida"
              valor={filtros.medida}
              onChange={(v) => alterar("medida", v)}
            />

            <Campo
              titulo="Avaria"
              valor={filtros.avaria}
              onChange={(v) => alterar("avaria", v)}
            />

            <Campo
              titulo="Data"
              valor={filtros.data}
              placeholder="dd/mm/aaaa"
              onChange={(v) => alterar("data", v)}
            />
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.clear} onPress={onClear}>
              <Text style={styles.clearText}>Limpar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.apply} onPress={onApply}>
              <Text style={styles.applyText}>Aplicar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function Campo({ titulo, valor, onChange, placeholder }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{titulo}</Text>

      <TextInput
        value={valor}
        onChangeText={onChange}
        placeholder={placeholder}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },

  container: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "85%",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text.black,
  },

  field: {
    marginBottom: 18,
  },

  label: {
    marginBottom: 8,
    fontWeight: "600",
    color: "#555",
  },

  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 48,
    backgroundColor: "#FFF",
  },

  footer: {
    flexDirection: "row",
    marginTop: 20,
  },

  clear: {
    flex: 1,
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.secondary,
    marginRight: 10,
  },

  apply: {
    flex: 1,
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: colors.secondary,
  },

  clearText: {
    color: colors.secondary,
    fontWeight: "700",
  },

  applyText: {
    color: "#FFF",
    fontWeight: "700",
  },
});
