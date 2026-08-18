import { StyleSheet } from "react-native";
import { colors } from "../../src/theme";

export const styles = StyleSheet.create({
  page: {
    paddingTop: 20,
    backgroundColor: colors.white,
    padding: 20,
  },

  safeArea: {
    flex: 1,
  },

  background: {
    flex: 1,
    width: "100%",
    height: "100%",
    alignItems: "center",
  },

  containerItems: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  containerItemsPrimary: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  footer: {
    marginBottom: 140,
  },

  content: {
    alignItems: "center",
  },

  wrapperError: {
    borderColor: colors.error,
    borderWidth: 1,
  },

  errorText: {
    color: colors.error,
    fontSize: 11,
    marginTop: 4,
  },

  logo: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },

  texto: {
    fontSize: 10,
  },

  line: {
    marginVertical: 15,
  },

  section: {
    marginBottom: 10,
    padding: 10,
    width: "100%",
    backgroundColor: "#e2e2e2ff",
    borderRadius: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
  },

  imageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    justifyContent: "center",
    marginTop: 10,
  },

  photo: {
    width: 140,
    height: 140,
    borderRadius: 6,
  },

  button: {
    backgroundColor: colors.secondary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  disabled: {
    backgroundColor: "#94a3b8",
  },

  removeButton: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "red",
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  removeText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "bold",
  },

  dropdown: {
    marginBottom: 16,
    borderColor: "#D1D5DB",
  },

  dropdownContainer: {
    flex: 1,
    flexDirection: "column",
  },

  field: {
    marginTop: 12,
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },

  readOnlyBox: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#F9FAFB",
    minHeight: 100,
  },

  readOnlyText: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 0,
  },

  head: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },

  avariasContainer: {
    width: "100%",
    marginTop: 8,
  },

  avariaCard: {
    width: "100%",
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E1E5E9",
  },

  avariaTitulo: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
  },

  avariaNome: {
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 21,
    marginBottom: 14,
  },

  avariaSubtitulo: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 8,
    marginBottom: 4,
  },

  avariaDescricao: {
    fontSize: 13,
    lineHeight: 20,
  },
});
