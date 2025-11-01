import { router } from 'expo-router';
import { Text, TouchableOpacity } from "react-native";

export default function Index() {
  return (
    <TouchableOpacity
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>testing 3 environments and eas updates</Text>
      <TouchableOpacity
        onPress={() => router.push("/modal")}
        style={{
          borderColor: "green",
          borderWidth: 1,
          padding: 10,
          borderRadius: 10,
          marginTop: 10
        }}>
        <Text style={{
          color: "green"
        }}>Button </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}
