import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../theme";

export default function SearchBar({
  value,
  onChangeText,
  onOpenFilter,
  onClear,
  placeholder = "Pesquisar laudo...",
}) {
  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={colors.gray500} />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.gray500}
          style={styles.input}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
        />

        {value.length > 0 && (
          <TouchableOpacity onPress={onClear} hitSlop={10}>
            <Ionicons name="close-circle" size={22} color={colors.gray500} />
          </TouchableOpacity>
        )}
      </View>
{/* 
      <TouchableOpacity style={styles.filterButton} onPress={onOpenFilter}>
        <MaterialCommunityIcons
          name="tune-variant"
          size={24}
          color={colors.white}
        />
      </TouchableOpacity> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 12,
  },

  searchBox: {
    flex: 1,
    height: 52,
    backgroundColor: colors.white,
    borderRadius: 14,

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 16,

    elevation: 3,

    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: colors.text.black,
  },

  filterButton: {
    width: 52,
    height: 52,

    marginLeft: 10,

    borderRadius: 14,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: colors.secondary,

    elevation: 3,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
});
