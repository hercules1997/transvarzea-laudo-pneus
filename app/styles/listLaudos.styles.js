import { Platform, StyleSheet } from "react-native";
import { colors } from "../../src/theme";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 160,
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 900,
  },
  loadingText: {
    marginTop: 12,
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  label: {
    fontWeight: "bold",
    color: colors.select,
  },

  box: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
  },

  fabBar: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: Platform.OS === "android" ? 80 : 50,
    height: 60,
    backgroundColor: colors.secondary,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    elevation: 8,
    color: colors.white,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
    alignItems: "center",
  },
  cardContent: {
    flexDirection: "row",
    flex: 1,
  },
  containerLeft: {
    width: "90%",
  },
  containerRight: {
    width: "10%",
    alignItems: "center",
    justifyContent: "center",
  },
  selectCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: "rgb(3, 20, 207)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  selectCircleAtivo: {
    backgroundColor: "rgb(91, 248, 39)",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222",
  },
  text: {
    fontSize: 14,
    color: "#555",
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    color: "#888",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 0,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.secondary,
  },
});
