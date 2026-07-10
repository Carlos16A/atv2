import { View, Text, StyleSheet } from "react-native";

export default function HorariosScreen({ route }) {
  const nome = route.params?.nome;

  return (
    <View style={styles.container}>
      {nome ? (
        <Text style={styles.titulo}>
          Olá, {nome}! Aqui estão seus horários:
        </Text>
      ) : (
        <Text style={styles.titulo}>
          Horários de aula não personalizados.
        </Text>
      )}

      <Text>Segunda: Matemática - 08h às 09h40</Text>
      <Text>Terça: Física - 10h às 11h40</Text>
      <Text>Quarta: Programação - 13h às 14h40</Text>
      <Text>Quinta: Redes - 15h às 16h40</Text>
      <Text>Sexta: Banco de Dados - 08h às 09h40</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#005AA7",
  },
});