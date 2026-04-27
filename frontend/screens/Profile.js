import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import globalStyles from "../../globalStyles";

const Profile = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  return (
    <KeyboardAvoidingView
      style={globalStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={globalStyles.scrollContainer}>
        <Image
          source={require("../../assets/user.png")}
          style={globalStyles.profileImage}
        />

        <TextInput
          style={globalStyles.input}
          placeholder="Enter your Name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={globalStyles.input}
          placeholder="Enter your Age"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />

        <View style={globalStyles.displayContainer}>
          <Text style={globalStyles.title}>Name: {name}</Text>
          <Text style={globalStyles.title}>Age: {age}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Profile;

