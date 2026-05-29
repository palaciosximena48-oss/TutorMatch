import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 32, fontWeight: "bold", textAlign: "center", marginBottom: 40 }}>
        TutorMatch
      </Text>

      <TextInput
        placeholder="Correo institucional"
        style={{ borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 10, marginBottom: 15 }}
      />

      <TextInput
        placeholder="Contraseña"
        secureTextEntry
        style={{ borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 10, marginBottom: 20 }}
      />

      <TouchableOpacity
        style={{ backgroundColor: "#1565F9", padding: 15, borderRadius: 30, alignItems: "center" }}
        onPress={() => router.push("/(tabs)/home")}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Iniciar sesión</Text>
      </TouchableOpacity>
    </View>
  );
} 