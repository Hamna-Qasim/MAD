import React from "react";
import { Modal, View, Text, Button } from "react-native";
import { globalStyle } from "./globalStyle";

export default function Modal3({ visible, setVisible }) {
  return (
    <Modal visible={visible} transparent={true}>
      <View style={globalStyle.modalOverlay}>
        <View style={globalStyle.modalBox}>
          <Text style={globalStyle.title}>Modern Modal 3</Text>

          <Text style={{ textAlign: "center", marginBottom: 15 }}>
            This is a slightly styled reusable modal.
          </Text>

          <View style={globalStyle.buttonRow}>
            <Button
              title="Close"
              color="#e74c3c"
              onPress={() => setVisible(false)}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}