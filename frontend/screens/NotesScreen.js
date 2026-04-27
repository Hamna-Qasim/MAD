import React, { useState, useEffect } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, ActivityIndicator, Alert,
} from "react-native";

import {
  collection, addDoc, onSnapshot,
  query, orderBy, serverTimestamp, where
} from "firebase/firestore";

import { auth, db } from "../../firebase";
import { signOut } from "firebase/auth";

export default function NotesScreen() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = auth.currentUser;
  if (!user) return null;

  useEffect(() => {
    const q = query(
      collection(db, "notes"),
      where("uid", "==", user.uid),
    );

    const unsub = onSnapshot(q, (snap) => {
      setNotes(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    return unsub;
  }, []);

  const saveNote = async () => {
    if (!note) return;

    await addDoc(collection(db, "notes"), {
      text: note,
      uid: user.uid,
      createdAt: serverTimestamp(),
    });

    setNote("");
  };

  const logout = () => signOut(auth);

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>My Notes</Text>
        <TouchableOpacity onPress={logout}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder="Write note..."
        placeholderTextColor="#555"
        style={styles.input}
        value={note}
        onChangeText={setNote}
      />

      <TouchableOpacity style={styles.btn} onPress={saveNote}>
        <Text style={styles.btnText}>Save</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator color="#6c63ff" />
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.note}>{item.text}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0b14", padding: 20 },
  header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },

  title: { color: "#fff", fontSize: 22, fontWeight: "700" },
  logout: { color: "#6c63ff" },

  input: {
    backgroundColor: "#13131f",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
    marginBottom: 10,
  },

  btn: {
    backgroundColor: "#6c63ff",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  btnText: { color: "#fff", fontWeight: "700" },

  card: {
    backgroundColor: "#13131f",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  note: { color: "#fff" },
});