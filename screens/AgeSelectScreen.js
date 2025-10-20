import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AgeSelectScreen({ navigation }) {
  async function selectGroup(group) {
    await AsyncStorage.setItem('ageGroup', group);
    navigation.navigate('Programa');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecciona tu grupo de edad</Text>
      <TouchableOpacity onPress={() => selectGroup('18-43')} style={styles.option}>
        <Text style={styles.optionText}>18 – 43 años</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => selectGroup('44-69')} style={styles.option}>
        <Text style={styles.optionText}>44 – 69 años</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  option: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, marginVertical: 10, width: '70%' },
  optionText: { color: '#fff', textAlign: 'center', fontSize: 18 },
});
