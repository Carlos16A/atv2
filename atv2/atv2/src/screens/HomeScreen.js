import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Button,
  Linking,
} from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Meu CEFET-MG</Text>

      <Text style={styles.texto}>
        Bem-vindo ao aplicativo do estudante!
      </Text>

      <Text style={styles.noticia}>
        • Semana de provas começa na próxima segunda-feira.
      </Text>

      <Text style={styles.noticia}>
        • Biblioteca terá horário estendido.
      </Text>

      <Text style={styles.noticia}>
        • Inscrições para monitoria estão abertas.
      </Text>

      <Text style={styles.noticia}>
        • Jogos estudantis acontecerão no próximo mês.
      </Text>

      <Text
        style={styles.link}
        onPress={() => Linking.openURL("https://www.cefetmg.br")}
      >
        Acessar site do CEFET-MG
      </Text>

      <View style={styles.botao}>
        <Button
          title="Ver meus horários"
          onPress={() =>
            navigation.navigate("Horários", {
              nome: "Ana",
            })
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F2F2F2",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#005AA7",
    marginBottom: 20,
  },

  texto: {
    fontSize: 18,
    marginBottom: 20,
  },

  noticia: {
    fontSize: 16,
    marginBottom: 15,
  },

  link: {
    color: "#ff6600",
    fontWeight: "bold",
    marginBottom: 30,
  },

  botao: {
    marginTop: 10,
  },
});