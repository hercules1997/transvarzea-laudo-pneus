import { ImageBackground, StyleSheet, View } from "react-native";

export default function Background({ children, overlayOpacity = 0.45 }) {
  return (
    <ImageBackground
      source={require("../../assets/images/backModel.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Camada escura */}
      <View
        style={[
          styles.overlay,
          { backgroundColor: `rgba(0,0,0,${overlayOpacity})` },
        ]}
      />

      {/* Conteúdo */}
      <View style={styles.content}>{children}</View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    zIndex: 1,
    backgroundColor: "rgba(67, 67, 67, 0.46)",
  },
});
