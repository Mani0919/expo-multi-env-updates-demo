// app/_layout.js
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" />
      <Stack.Screen
        name="modal"
        options={{
          presentation: "modal", // Enables modal behavior
          sheetAllowedDetents: [0.5, 1], // iOS bottom-sheet modal effect
        }}
      />
    </Stack>
  );
}
