import { useState } from "react";
import { View, TextInput, FlatList, Text, TouchableOpacity } from "react-native";
import { tutors } from "./tutorsData"; // crea un archivo con tus datos de tutores
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter(); 
  const [query, setQuery] = useState("");

  const filteredTutors = tutors.filter(
    (t: any) => t.name.toLowerCase().includes(query.toLowerCase()) || t.subject.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Buscar tutor o materia..."
        value={query}
        onChangeText={setQuery}
        style={{ borderWidth: 1, padding: 12, borderRadius: 10, marginBottom: 20 }}
      />

      <FlatList
        data={filteredTutors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push({ pathname: "/(tabs)/profile", params: item })}
            style={{ padding: 15, backgroundColor: "#fff", marginBottom: 10, borderRadius: 10 }}
          >
            <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
            <Text>{item.subject}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}