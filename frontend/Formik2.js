import React from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { Formik } from "formik";

export default function Formik2() {
  return (
    <Formik
      initialValues={{ username: "", password: "" }}
      onSubmit={(values) => {
        Alert.alert("Form Submitted", `User: ${values.username}`);
        console.log("Form Data:", values);
      }}
    >
      {({ handleChange, handleSubmit, values }) => {
        const { username, password } = values;

        return (
          <View style={styles.container}>

            <Text style={styles.title}>Formik 2</Text>

            <TextInput
              placeholder="Username"
              value={username}
              onChangeText={handleChange("username")}
              style={styles.input}
            />

            <TextInput
              placeholder="Password"
              value={password}
              onChangeText={handleChange("password")}
              secureTextEntry
              style={styles.input}
            />

            <Button title="Submit" color="green" onPress={handleSubmit} />

          </View>
        );
      }}
    </Formik>
  );
}

const styles = StyleSheet.create({ 
  container: { padding: 20, }, 
  title: { fontSize: 18, fontWeight: "600", marginBottom: 15, textAlign: "center", }, 
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 12, borderRadius: 6, }, })