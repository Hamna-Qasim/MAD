import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert, StatusBar,
  KeyboardAvoidingView, Platform,
} from "react-native";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";

import { auth } from "../../firebase";

export default function AuthScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Fill all fields");
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
     
    } catch (e) {
      Alert.alert("Auth Error", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>NoteVault ✦</Text>
      <Text style={styles.subtitle}>Notes + Movies App</Text>

      <View style={styles.card}>
        <View style={styles.tabRow}>
          <TouchableOpacity onPress={() => setIsLogin(true)} style={[styles.tab, isLogin && styles.activeTab]}>
            <Text style={styles.tabText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setIsLogin(false)} style={[styles.tab, !isLogin && styles.activeTab]}>
            <Text style={styles.tabText}>Signup</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#555"
          style={styles.input}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#555"
          secureTextEntry
          style={styles.input}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleAuth}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>{isLogin ? "Login" : "Signup"}</Text>}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0b14", justifyContent: "center", padding: 20 },
  title: { fontSize: 30, fontWeight: "800", color: "#fff", textAlign: "center" },
  subtitle: { color: "#666", textAlign: "center", marginBottom: 30 },

  card: { backgroundColor: "#13131f", padding: 20, borderRadius: 15 },

  tabRow: { flexDirection: "row", marginBottom: 15 },
  tab: { flex: 1, padding: 10, alignItems: "center" },
  activeTab: { backgroundColor: "#6c63ff", borderRadius: 10 },
  tabText: { color: "#fff" },

  input: {
    backgroundColor: "#0b0b14",
    borderWidth: 1,
    borderColor: "#1f1f35",
    borderRadius: 10,
    padding: 12,
    color: "#fff",
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#6c63ff",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  btnText: { color: "#fff", fontWeight: "700" },
});