import { StyleSheet } from "react-native";
import { colors } from "../../theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },

  label: {
    marginBottom: 6,
    fontSize: 14,
    color: colors.disabled,
  },
  labelError: {
    color: colors.error,
  },

  select: {
    height: 48,
    minWidth: "160",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    justifyContent: "center",
    color: colors.text.black,
    paddingHorizontal: 12,
    backgroundColor: colors.white,
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  selectError: {
    borderColor: colors.error,
  },

  value: {
    fontSize: 16,
    color: colors.text.black,
  },
  placeholder: {
    color: colors.placeholder,
  },

  error: {
    marginTop: 4,
    fontSize: 12,
    color: colors.error,
  },

  /* MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.modalOverlay,
    justifyContent: "flex-end",
  },

  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    maxHeight: "85%",
    padding: 16,
    marginBottom: 60,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  closeText: {
    fontSize: 14,
    color: colors.exit,
  },

  search: {
    height: 44,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
  },

  sectionTitle: {
    marginTop: 16,
    marginBottom: 6,
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
    textTransform: "uppercase",
  },

  item: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  itemText: {
    fontSize: 16,
  },
});
