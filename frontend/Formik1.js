import React from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { Formik } from "formik";

export default function Formik1(props) {
    return (
        <Formik
            initialValues={{ name: "", email: "" }}
            onSubmit={(values) => {
                props.onSubmitForm(values);
                
            }}
        >
            {(props) => (
                <View style={styles.container}>

                    <Text style={styles.title}>Formik Form</Text>

                    <TextInput
                        placeholder="Enter Name"
                        value={props.values.name}
                        onChangeText={props.handleChange("name")}
                        style={styles.input}
                    />

                    <TextInput
                        placeholder="Enter Email"
                        value={props.values.email}
                        keyboardType="email-address"
                        onChangeText={props.handleChange("email")}
                        style={styles.input}
                    />

                    <View style={styles.button}>
                        <Button title="Submit" onPress={props.handleSubmit} />
                    </View>

                </View>
            )}
        </Formik>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },

    title: {
        fontSize: 20,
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

    button: {
        marginTop: 10,
    },
});