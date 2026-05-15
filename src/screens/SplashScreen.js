import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { useEffect, useRef } from "react";
export default function SplashScreen({ navigation }) {
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1.1, duration: 1200, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 1200, useNativeDriver: true }),
    ])).start();
  }, []);
  return (
    <View style={styles.c}>
      <Animated.View style={[styles.eye, { transform: [{ scale: pulse }] }]}>
        <View style={styles.iris}><View style={styles.pupil} /></View>
      </Animated.View>
      <Text style={styles.name}>Genvy</Text>
      <Text style={styles.tag}>Content others envy</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Login")}>
        <Text style={styles.btnT}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  c: { flex: 1, backgroundColor: "#1e1b2e", alignItems: "center", justifyContent: "center", gap: 12 },
  eye: { width: 80, height: 46, backgroundColor: "#2a2040", borderRadius: 40, borderWidth: 2, borderColor: "#b39ddb", alignItems: "center", justifyContent: "center" },
  iris: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#7e57c2", alignItems: "center", justifyContent: "center" },
  pupil: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#ce93d8" },
  name: { fontSize: 32, fontWeight: "800", color: "#e8d5f5", letterSpacing: 4, marginTop: 8 },
  tag: { fontSize: 12, color: "#b39ddb", letterSpacing: 2 },
  btn: { backgroundColor: "#7e57c2", borderRadius: 999, paddingVertical: 12, paddingHorizontal: 40, marginTop: 16 },
  btnT: { color: "#f3e5f5", fontWeight: "700", fontSize: 14, letterSpacing: 1 },
});
