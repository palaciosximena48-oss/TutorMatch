import { View, Text, Image, TouchableOpacity } from "react-native";
import { colors } from "../../theme";

export default function Profile() {
  return (
    <View style={{
      flex: 1,
      backgroundColor: colors.background,
      padding: 20
    }}>

      {/* CARD PERFIL */}
      <View style={{
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 20,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        elevation: 3
      }}>

        <Image
          source={{ uri: "https://i.pravatar.cc/200?img=5" }}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            marginBottom: 15
          }}
        />

        <Text style={{ fontSize: 22, fontWeight: "bold" }}>
          Laura Gómez
        </Text>

        <Text style={{ color: colors.subtitle, marginTop: 5 }}>
          Tutora de Base de Datos
        </Text>

        <Text style={{ marginTop: 10 }}>
          ⭐ 4.8 (120 reseñas)
        </Text>
      </View>

      {/* DESCRIPCIÓN */}
      <View style={{
        marginTop: 20,
        backgroundColor: colors.card,
        padding: 15,
        borderRadius: 15
      }}>
        <Text style={{ fontWeight: "bold", marginBottom: 5 }}>
          Sobre el tutor
        </Text>

        <Text style={{ color: colors.subtitle }}>
          Experiencia enseñando bases de datos, SQL y modelado de datos.
          Clases personalizadas para estudiantes universitarios.
        </Text>
      </View>

      {/* BOTÓN */}
      <TouchableOpacity
        style={{
          marginTop: 30,
          backgroundColor: colors.primary,
          padding: 15,
          borderRadius: 20,
          alignItems: "center"
        }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>
          Agendar tutoría
        </Text>
      </TouchableOpacity>

    </View>
  );
} 