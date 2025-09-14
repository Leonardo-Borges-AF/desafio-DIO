import React from "react";
import {
  View,
  Text,
  Image,
  Linking,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/profile.png")}
        style={styles.image}
      />
      <Text style={styles.name}>Leonardo Borges</Text>

      <TouchableOpacity
        onPress={() => Linking.openURL("https://linkedin.com/in/seulinkedin")}
      >
        <Text style={styles.link}>LinkedIn</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => Linking.openURL("https://github.com/seugithub")}
      >
        <Text style={styles.link}>GitHub</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => Linking.openURL("mailto:seuemail@gmail.com")}
      >
        <Text style={styles.link}>Email</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("SkillScreen")}>
        <Text style={styles.button}>Ver Habilidades →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  name: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  link: { fontSize: 18, color: "blue", marginBottom: 10 },
  button: { marginTop: 20, fontSize: 18, color: "green", fontWeight: "bold" },
});
