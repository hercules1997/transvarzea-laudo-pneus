import { useMemo, useState } from "react";
import {
  Modal,
  SafeAreaView,
  SectionList,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./styles/ModernSelect.styles";

export default function ModernSelect({
  label,
  value,
  sections,
  onSelect,
  placeholder = "Selecione",
  error,
}) {
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState("");

  const filteredSections = useMemo(() => {
    if (!search) return sections;

    return sections
      .map((section) => ({
        ...section,
        data: section.data.filter((item) =>
          item.label.toLowerCase().includes(search.toLowerCase()),
        ),
      }))
      .filter((section) => section.data.length > 0);
  }, [search, sections]);

  function closeModal() {
    setVisible(false);
    setSearch("");
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.label, error && styles.labelError]}>{label}</Text>

      <TouchableOpacity
        style={[styles.select, error && styles.selectError]}
        onPress={() => setVisible(true)}
        activeOpacity={0.7}
      >
        <Text style={[styles.value, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
      </TouchableOpacity>

      {error && <Text style={styles.error}>{error}</Text>}

      {/* STATUS BAR CONTROLADA */}
      {visible && (
        <StatusBar
          hidden
          animated
          translucent
          backgroundColor="rgba(0,0,0,0.5)"
        />
      )}

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={closeModal} // ANDROID BACK BUTTON
      >
        <SafeAreaView style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* HEADER */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{label}</Text>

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
            <SectionList
              sections={filteredSections}
              keyExtractor={(item) => item.value}
              keyboardShouldPersistTaps="handled"
              renderSectionHeader={({ section }) => (
                <Text style={styles.sectionTitle}>{section.title}</Text>
              )}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.item}
                  onPress={() => {
                    onSelect(item.value);
                    closeModal();
                  }}
                >
                  <Text style={styles.itemText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}
