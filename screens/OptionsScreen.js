import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OptionsScreen() {
  async function clearData() {
    await AsyncStorage.clear();
    Alert.alert('Datos reiniciados', 'Se ha borrado todo el progreso y respuestas.');
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>
        Opciones de la aplicación
      </Text>
      <TouchableOpacity
        onPress={clearData}
        style={{
          backgroundColor: 'red',
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Reiniciar datos</Text>
      </TouchableOpacity>
    </View>
  );
}
