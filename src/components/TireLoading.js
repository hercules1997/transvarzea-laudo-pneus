import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";

export default function TireLoading({ size = 120, visible }) {
  const rotation = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    if (!visible) return;

    rotation.setValue(0);

    const animation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    animation.start();

    return () => animation.stop();
  }, [rotation, visible]);

  if (!visible) return null;

  const rotate = rotation.interpolate({
    inputRange: [0, 0.5],
    outputRange: ["1deg", "360deg"],
  });

  return (
    <View style={styles.overlay}>
      <Animated.Image
        source={require("../../assets/images/pneu.png")}
        style={{
          width: size,
          height: size,
          transform: [{ rotate }],
        }}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
});
