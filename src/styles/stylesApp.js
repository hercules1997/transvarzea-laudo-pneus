import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  page: {
    paddingTop: 50,
    color: "#000000ff",
    backgroundColor: "#000000ff",
    padding: 20,
  },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  head: {
    // flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
  },
  footer: {
    display: "hidden",
    marginBottom: 140,
  },
  content: {
    alignItems: "center",
  },

  logo: {
    width: 100,
    height: 100,
    alignContent: "center",
    resizeMode: "contain",
    shadowColor: "#fff",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitle: {
    fontSize: 14,
    color: "#fff",
    marginBottom: "3%",
  },
  texto: {
    fontSize: 10,
  },
  line: {
    marginVertical: 15,
    color: "#ffffffff",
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
    color: "#000000ff",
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
    backgroundColor: "#2563eb",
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
    color: "#fff",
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
});
