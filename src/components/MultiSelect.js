import { useState } from "react";
import {
  FlatList,
  Modal,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./styles/MultiSelect.styles";

export default function MultiSelect({
  value = [],
  items = [],
  setValue,
  placeholder = "Selecione",
}) {
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState("");

  function closeModal() {
    setVisible(false);
    setSearch("");
  }

  const toggleItem = (itemValue) => {
    setValue((prev) =>
      prev.includes(itemValue)
        ? prev.filter((v) => v !== itemValue)
        : [...prev, itemValue]
    );
  };

  const filteredItems = items.filter((i) =>
    i.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* CAMPO */}
      <TouchableOpacity
        style={styles.input}
        onPress={() => setVisible(true)}
        activeOpacity={0.8}
      >
        {value.length === 0 ? (
          <Text style={styles.placeholder}>{placeholder}</Text>
        ) : (
          <View style={styles.badgeContainer}>
            {value.map((v) => (
              <View key={v} style={styles.badge}>
                <Text style={styles.badgeText}>{v}</Text>
              </View>
            ))}
          </View>
        )}
      </TouchableOpacity>

      {/* STATUS BAR */}
      {visible && (
        <StatusBar
          hidden
          animated
          translucent
          backgroundColor="rgba(0,0,0,0.5)"
        />
      )}

      {/* MODAL */}
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={closeModal} // ANDROID BACK
      >
        <SafeAreaView style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* HEADER */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Selecione</Text>

              <TouchableOpacity onPress={closeModal}>
                <Text style={styles.closeText}>Fechar</Text>
              </TouchableOpacity>
            </View>

            {/* SEARCH */}
            <TextInput
              style={styles.search}
              placeholder="Pesquisar..."
              value={search}
              onChangeText={setSearch}
            />

            {/* LISTA */}
            <FlatList
              data={filteredItems}
              keyExtractor={(item) => item.value}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => {
                const selected = value.includes(item.value);

                return (
                  <TouchableOpacity
                    style={[styles.listItem, selected && styles.selectedItem]}
                    onPress={() => toggleItem(item.value)}
                  >
                    <Text
                      style={[
                        styles.listItemLabel,
                        selected && styles.selectedItemLabel,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />

            {/* FOOTER */}
            <TouchableOpacity style={styles.confirmButton} onPress={closeModal}>
              <Text style={styles.confirmText}>Concluir</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}
