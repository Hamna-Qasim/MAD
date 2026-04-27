import React from "react";
import { Text, TouchableOpacity, ImageBackground, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import globalStyles from "../../globalStyles";

const Home = ({ navigation }) => {
  return (
    <ImageBackground
      source={require("../../assets/bg.jpg")}
      style={[globalStyles.background, { flex: 1 }]}
    >
      {/* Top Right Profile Button */}
      <View
        style={{
          width: "100%",
          alignItems: "flex-end",
          paddingTop: 5,
          paddingRight: 20,
          paddingBottom: 400,
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.navigate("Profile")}
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: "white",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="person" size={26} color="brown" />
        </TouchableOpacity>
      </View>

      <Text style={globalStyles.title}>Student App</Text>

      <TouchableOpacity
        style={globalStyles.button}
        onPress={() => navigation.navigate("Settings")}
      >
        <Text style={globalStyles.buttonText}>Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={globalStyles.button}
        onPress={() => navigation.navigate("Contact")}
      >
        <Text style={globalStyles.buttonText}>Contact</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
};

export default Home;