import DropDownPicker from "react-native-dropdown-picker";
import { View, Text, StyleSheet } from "react-native";

export default function SelectField({
  label,
  open,
  value,
  items,
  setOpen,
  setValue,
  placeholder = "Selecione",
  searchable = false,
  listMode = "MODAL",
  zIndex = 1000,
}) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <DropDownPicker
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        placeholder={placeholder}
        searchable={searchable}
        listMode={listMode}
        zIndex={zIndex}
        multiple={false}
        mode="SIMPLE"
        style={styles.picker}
        dropDownContainerStyle={styles.dropDownContainer}
        listItemContainerStyle={styles.listItem}
        listItemLabelStyle={styles.listItemLabel}
        selectedItemContainerStyle={styles.selectedItem}
        selectedItemLabelStyle={styles.selectedItemLabel}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },

  label: {
    fontSize: 12,
    marginBottom: 4,
    color: "#000",
  },

  picker: {
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    borderRadius: 0,
    minHeight: 45,
  },

  dropDownContainer: {
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    backgroundColor: "#fff",
  },

  listItem: {
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  listItemLabel: {
    fontSize: 12,
    color: "#000",
  },

  selectedItem: {
    backgroundColor: "#ffdb11ff",
  },

  selectedItemLabel: {
    fontWeight: "bold",
    color: "#000",
  },
});
