import { StyleSheet } from "react-native";
import { colors } from "../../theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    position: "absolute",
    left: 12,
    top: 14,
    fontSize: 14,
    color: colors.placeholder,
    backgroundColor: colors.white,
    paddingHorizontal: 4,
    zIndex: 1,
  },
  labelFocused: {
    top: -10,
    fontSize: 12,
    color: colors.placeholder,
    fontWeight: "700",
    marginBottom: 10,
    borderRadius: 5,
  },
  labelError: {
    color: colors.error,
    fontWeight: "500",
  },
  input: {
    height: 48,
    minWidth: "160",

    borderWidth: 1,
    borderColor: colors.border,
    color: colors.secondary,
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: colors.white,
  },
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  inputError: {
    borderColor: colors.error,
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: colors.error,
  },
});
