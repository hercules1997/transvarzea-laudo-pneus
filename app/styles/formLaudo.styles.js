import { StyleSheet } from "react-native";
import { colors } from "../../src/theme";

export const styles = StyleSheet.create({
  page: {
    paddingTop: 20,
    color: colors.text.black,
    backgroundColor: colors.secondary,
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
  },

  containerItemsPrimary: {
justifyContent: "space-around",

    flexDirection: "row",
  },

  footer: {
    display: "hidden",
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
    alignContent: "center",
    resizeMode: "contain",
    shadowColor: colors.white,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.white,
  },
  subtitle: {
    fontSize: 14,
    color: colors.white,
    marginBottom: "3%",
  },
  texto: {
    fontSize: 10,
  },
  line: {
    marginVertical: 15,
    color: colors.white,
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
    color: colors.secondary,
    fontWeight: "bold",
    alignItems: "center",
    borderColor: "#e4f803ff",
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
    backgroundColor: "#f9cc00ff",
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
    borderColor: "#D1D5DB",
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
  cards: {
    backgroundColor: "#fdd300ff",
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
    width: "100%",
    justifyContent: "space-between",
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f9cc00ff",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#f9cc00ff",
  },
});
