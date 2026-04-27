import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import globalStyles from "../../globalStyles";

const Contact = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (email.trim() === "") {
      Alert.alert("Error", "Please enter your email");
    } else {
      Alert.alert("Success", `Email submitted: ${email}`);
      setEmail("");
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Contact Us</Text>

      <View style={globalStyles.iconInputContainer}>
        <MaterialIcons
          name="email" 
          size={24} 
          color="black" 
          style={globalStyles.iconStyle}
        />
        <TextInput
          style={globalStyles.flexInput}
          placeholder="Enter your email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
        <Text style={globalStyles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Contact;

