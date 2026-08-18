import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";

import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";

import { colors } from "../../theme";
import { formatarData } from "../../utils/formatDate";

export default function LaudoCard({
  item,
  selecionado,
  modoSelecao,
  scaleAnim,

  onPress,
  onLongPress,
  onDuplicar,
}) {
  const dados = item.dados ?? item;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={250}
      style={styles.card}
    >
      {modoSelecao && (
        <Animated.View
          style={[
            styles.check,
            selecionado && styles.checkActive,
            selecionado && {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {selecionado && (
            <Ionicons name="checkmark" size={16} color={colors.white} />
          )}
        </Animated.View>
      )}

      <View style={styles.header}>
        <View style={styles.titleRow}>
          <MaterialCommunityIcons
            name="file-document-outline"
            size={22}
            color={colors.secondary}
          />

          <Text style={styles.title}>Laudo nº {item.id}</Text>
        </View>

        <TouchableOpacity onPress={onDuplicar}>
          <MaterialCommunityIcons
            name="content-copy"
            size={22}
            color={colors.gray600}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.separator} />

      <Item icon="calendar" text={formatarData(item.data)} />

      <Item
        icon="account"
        text={dados.consultor || dados.cliente || dados.empresa || "-"}
      />

      <Item icon="car" text={dados.placa || "-"} />

      <Item
        icon="tire"
        text={`${dados.marca || "-"} • ${dados.medida || "-"}`}
      />

      <Item icon="alert-circle" color="#D97706" text={dados.avaria || "-"} />
    </TouchableOpacity>
  );
}

function Item({ icon, text, color = colors.gray700 }) {
  return (
    <View style={styles.item}>
      <MaterialCommunityIcons name={icon} size={18} color={color} />

      <Text numberOfLines={2} style={styles.itemText}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,

    marginHorizontal: 16,
    marginVertical: 8,

    padding: 18,

    borderRadius: 18,

    elevation: 4,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  title: {
    marginLeft: 8,
    fontSize: 17,
    fontWeight: "700",
    color: colors.text.black,
  },

  separator: {
    height: 1,
    backgroundColor: "#ECECEC",
    marginVertical: 14,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  itemText: {
    marginLeft: 10,
    flex: 1,
    color: colors.gray700,
    fontSize: 15,
  },

  check: {
    position: "absolute",

    top: 12,
    right: 12,

    width: 28,
    height: 28,

    borderRadius: 14,

    borderWidth: 2,
    borderColor: colors.secondary,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: colors.white,

    zIndex: 100,
  },

  checkActive: {
    backgroundColor: colors.secondary,
  },
});
