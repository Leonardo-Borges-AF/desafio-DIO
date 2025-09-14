import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function Skill() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/profile.png")}
        style={styles.image}
      />
      <Text style={styles.name}>Leonardo Borges</Text>

      <View style={styles.skillBox}>
        <Text style={styles.skill}>React Native - ⭐⭐⭐⭐☆</Text>
        <Text style={styles.skill}>JavaScript - ⭐⭐⭐⭐☆</Text>
        <Text style={styles.skill}>Solidity - ⭐⭐⭐☆☆</Text>
        <Text style={styles.skill}>Blockchain - ⭐⭐⭐⭐☆</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  name: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  skillBox: { alignItems: "flex-start" },
  skill: { fontSize: 16, marginBottom: 8 },
});
