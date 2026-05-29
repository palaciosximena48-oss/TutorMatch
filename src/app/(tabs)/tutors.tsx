import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";

const tutors = [
  { id: "1", name: "Laura Gómez", subject: "Base de datos", rating: 4.8, image: "https://i.pravatar.cc/150?img=1" },
  { id: "2", name: "Santiago Pérez", subject: "Programación", rating: 4.9, image: "https://i.pravatar.cc/150?img=2" },
  { id: "3", name: "Ana López", subject: "Matemáticas", rating: 4.7, image: "https://i.pravatar.cc/150?img=3" },
];

export default function Tutors() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: "#f7f8fc", padding: 15 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 15 }}>
        Tutores disponibles
      </Text>

      <FlatList
        data={tutors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/(tabs)/profile",
                params: {
                  name: item.name,
                  subject: item.subject,
                  rating: item.rating,
                  image: item.image,
                },
              })
            }
            style={{
              flexDirection: "row",
              backgroundColor: "white",
              padding: 15,
              borderRadius: 15,
              marginBottom: 10,
              alignItems: "center",
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                marginRight: 15,
              }}
            />

            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                {item.name}
              </Text>
              <Text>{item.subject}</Text>
              <Text>⭐ {item.rating}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}