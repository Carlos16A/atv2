import { View, Text, Button, Alert, StyleSheet } from "react-native";

export default function AjudaScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Perguntas Frequentes</Text>

      <Text>• Como acessar o SIGAA?</Text>
      <Text>• Como solicitar declaração de matrícula?</Text>
      <Text>• Onde consultar minhas notas?</Text>

      <Button
        title="Fale conosco"
        onPress={() =>
          Alert.alert(
            "Contato",
            "Entre em contato pelo e-mail suporte@cefetmg.br"
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#005AA7",
  },
});