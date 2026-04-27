import React from "react";
import { Modal, View, Text, TextInput, Button, StyleSheet } from "react-native";
import { Formik } from "formik";

export default function Formik3({ visible, setVisible }) {
  return (
    <Modal visible={visible} transparent={true}>
      <View style={styles.overlay}>

        <View style={styles.box}>

          <Formik
            initialValues={{ name: "", email: "" }}
            onSubmit={(values) => {
              console.log("Submitted:", values);
              setVisible(false); // close modal after submit
            }}
          >
            {({ handleChange, handleSubmit, values }) => {
              const { name, email } = values;

              return (
                <View>

                  <Text style={styles.title}>Modal Formik</Text>

                  <TextInput
                    placeholder="Name"
                    value={name}
                    onChangeText={handleChange("name")}
                    style={styles.input}
                  />

                  <TextInput
                    placeholder="Email"
                    value={email}
                    onChangeText={handleChange("email")}
                    keyboardType="email-address"
                    style={styles.input}
                  />

                  <Button
                    title="Submit"
                    color="green"
                    onPress={handleSubmit}
                  />

                  <View style={{ marginTop: 10 }}>
                    <Button
                      title="Close"
                      color="red"
                      onPress={() => setVisible(false)}
                    />
                  </View>

                </View>
              );
            }}
          </Formik>

        </View>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  box: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    width: 280,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
});