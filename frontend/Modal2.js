import React from "react";
import { Modal, View, Text, Button } from "react-native";

export default function Modal2({ visible, setVisible }) {
  return (
    <Modal visible={visible} transparent={true}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(0,0,0,0.5)", 
          
        }}
      >
        <View
          style={{
            backgroundColor: "white",
            padding: 20,
            borderRadius: 10,
            width: 250,
            alignItems: "center",
          }}
        >
          <Text style={{ marginBottom: 10 }}>Styled Modal 2</Text>

          <Button color="green" title="Close" onPress={() => setVisible(false)} />
        </View>
      </View>
    </Modal>
  );
}