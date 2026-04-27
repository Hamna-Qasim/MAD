import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from "react-native";

export default function MoviesScreen() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://reactnative.dev/movies.json")
      .then(res => res.json())
      .then(data => setMovies(data.movies))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <ActivityIndicator style={{ marginTop: 50 }} color="#6c63ff" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Movies</Text>

      <FlatList
        data={movies}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.movie}>{item.title}</Text>
            <Text style={styles.year}>{item.releaseYear}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0b14", padding: 20 },
  title: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 10 },

  card: {
    backgroundColor: "#13131f",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  movie: { color: "#fff", fontSize: 16 },
  year: { color: "#666", marginTop: 4 },
});