import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <View style={styles.c}>
      <Text style={styles.title}>Welcome back</Text>
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#3d2f5e" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#3d2f5e" secureTextEntry value={password} onChangeText={setPassword} />
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Main")}><Text style={styles.btnT}>Log in</Text></TouchableOpacity>
      <TouchableOpacity style={styles.btn2}><Text style={styles.btn2T}>G  Continue with Google</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  c: { flex: 1, backgroundColor: "#1e1b2e", padding: 24, justifyContent: "center", gap: 12 },
  title: { fontSize: 22, fontWeight: "700", color: "#e8d5f5", marginBottom: 8 },
  input: { backgroundColor: "#2a2040", borderRadius: 8, borderWidth: 0.5, borderColor: "#3d2f5e", padding: 12, color: "#e8d5f5", fontSize: 14 },
  btn: { backgroundColor: "#7e57c2", borderRadius: 8, padding: 14, alignItems: "center" },
  btnT: { color: "#f3e5f5", fontWeight: "700", fontSize: 14 },
  btn2: { backgroundColor: "#2a2040", borderRadius: 8, padding: 14, alignItems: "center", borderWidth: 0.5, borderColor: "#3d2f5e" },
  btn2T: { color: "#b39ddb", fontSize: 14 },
});
