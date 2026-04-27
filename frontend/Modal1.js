import React from 'react';
import { View, Text, Button, Modal } from 'react-native';

export default function Modal1({ visible, setVisible }) {
  return (
    <Modal 
      visible={visible} 
    >
      <View style={{ flex: 1, justifyContent: 'center' }}>
        
        <Text>This is a Modal</Text>

        <Button 
          title="Close Modal" 
          onPress={() => setVisible(false)} 
        />

      </View>
    </Modal>
  );
}