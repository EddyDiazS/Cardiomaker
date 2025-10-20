import React from 'react';
import { View, Text, Button } from 'react-native';

export default function ResultScreen({ route, navigation }) {
  const { isApt } = route.params || { isApt: false };
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      {isApt ? (
        <>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'green' }}>
            ¡Eres apto para actividad física!
          </Text>
          <Text style={{ marginVertical: 12 }}>
            Ahora selecciona tu grupo de edad para ver el programa recomendado.
          </Text>
          <Button title="Seleccionar Grupo de Edad" onPress={() => navigation.replace('AgeSelect')} />
        </>
      ) : (
        <>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'crimson' }}>
            No eres apto actualmente
          </Text>
          <Text style={{ marginVertical: 12 }}>
            Consulta a un médico calificado antes de iniciar cualquier programa.
          </Text>
        </>
      )}
    </View>
  );
}
