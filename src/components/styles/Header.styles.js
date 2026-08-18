import { StyleSheet } from "react-native";
import { colors,  typography } from "../../theme";

export const styles = StyleSheet.create({
 
  background: {
    backgroundColor: colors.primary,
  },
  head: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 120,
    height: 80,
  },
  title: {
    fontSize: typography.sizes.lg,
    fontWeight: "bold",
    color: colors.text.black,
    padding: 6,
    borderTopWidth: 1,
    marginTop: 10,
    textAlign: "center"
  },
  subtitle: {
    fontSize: typography.sizes.xs,
    color: colors.text.black,
  },
});
