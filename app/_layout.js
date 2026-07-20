import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />

      <Stack.Screen name="formLaudo" />

      <Stack.Screen name="listLaudos" />
    </Stack>
  );
}
