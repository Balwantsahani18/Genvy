import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useState } from "react";
export default function HomeScreen({ navigation }) {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("image");
  return (
    <ScrollView style={styles.c}>
      <View style={styles.inner}>
        <View style={styles.header}>
          <Text style={styles.logo}>Genvy</Text>
          <View style={styles.tag}><Text style={styles.tagT}>5 free left</Text></View>
        </View>
        <Text style={styles.greeting}>Hi there! ??</Text>
        <Text style={styles.sub}>What will you create today?</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Create with AI</Text>
          <View style={styles.row}>
            <TouchableOpacity style={[styles.toggle, mode==="image" && styles.toggleOn]} onPress={()=>setMode("image")}>
              <Text style={[styles.toggleT, mode==="image" && styles.toggleTOn]}>Image</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.toggle, mode==="video" && styles.toggleOn]} onPress={()=>setMode("video")}>
              <Text style={[styles.toggleT, mode==="video" && styles.toggleTOn]}>Video</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inputRow}>
            <TextInput style={styles.input} placeholder="Type your prompt here..." placeholderTextColor="#3d2f5e" value={prompt} onChangeText={setPrompt} multiline />
            <TouchableOpacity style={styles.mic}><Text style={{fontSize:18}}>??</Text></TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.genBtn} onPress={()=>navigation.navigate("Create",{prompt,mode})}>
            <Text style={styles.genBtnT}>Generate</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  c: { flex: 1, backgroundColor: "#1e1b2e" },
  inner: { padding: 16, gap: 12 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  logo: { fontSize: 20, fontWeight: "800", color: "#e8d5f5", letterSpacing: 2 },
  tag: { backgroundColor: "#3d2f5e", borderRadius: 999, paddingVertical: 3, paddingHorizontal: 10 },
  tagT: { fontSize: 10, color: "#b39ddb" },
  greeting: { fontSize: 22, fontWeight: "700", color: "#e8d5f5" },
  sub: { fontSize: 13, color: "#b39ddb" },
  card: { backgroundColor: "#2a2040", borderRadius: 12, padding: 14, borderWidth: 0.5, borderColor: "#3d2f5e", gap: 10 },
  cardTitle: { fontSize: 14, fontWeight: "600", color: "#ce93d8" },
  row: { flexDirection: "row", gap: 8 },
  toggle: { flex: 1, backgroundColor: "#2e2447", borderRadius: 8, padding: 8, alignItems: "center", borderWidth: 0.5, borderColor: "#3d2f5e" },
  toggleOn: { backgroundColor: "#7e57c2", borderColor: "#7e57c2" },
  toggleT: { color: "#b39ddb", fontSize: 13 },
  toggleTOn: { color: "#f3e5f5" },
  inputRow: { flexDirection: "row", gap: 8, alignItems: "flex-end" },
  input: { flex: 1, backgroundColor: "#2e2447", borderRadius: 8, borderWidth: 0.5, borderColor: "#7e57c2", padding: 10, color: "#e8d5f5", fontSize: 13, minHeight: 44 },
  mic: { width: 44, height: 44, borderRadius: 999, backgroundColor: "#7e57c2", alignItems: "center", justifyContent: "center" },
  genBtn: { backgroundColor: "#7e57c2", borderRadius: 8, padding: 14, alignItems: "center" },
  genBtnT: { color: "#f3e5f5", fontWeight: "700", fontSize: 14, letterSpacing: 1 },
});
