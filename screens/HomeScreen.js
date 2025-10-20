import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
  const [isApt, setIsApt] = useState(null);
  const [progress, setProgress] = useState(0);
  const [ageGroup, setAgeGroup] = useState(null);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => loadData());
    loadData();
    return unsubscribe;
  }, [navigation]);

  async function loadData() {
    const parqData = await AsyncStorage.getItem('parq');
    const done = await AsyncStorage.getItem('completedExercises');
    const totalDone = done ? JSON.parse(done).length : 0;
    const group = await AsyncStorage.getItem('ageGroup');
    if (parqData) {
      const parsed = JSON.parse(parqData);
      setIsApt(parsed.isApt);
      setProgress(totalDone);
    } else {
      setIsApt(null);
      setProgress(0);
    }
    if (group) setAgeGroup(group);
  }

  const percent = (progress / 5) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estado actual</Text>
      {isApt === null ? (
        <>
          <Text style={styles.text}>Aún no has completado la encuesta PAR-Q.</Text>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Encuesta')}>
            <Text style={styles.buttonText}>Realizar encuesta</Text>
          </TouchableOpacity>
        </>
      ) : isApt ? (
        <>
          <Text style={[styles.text, { color: 'green', fontWeight: 'bold' }]}>
            Apto para realizar ejercicio
          </Text>
          {ageGroup && (
            <Text style={styles.text}>
              Grupo de edad: {ageGroup === '18-43' ? '18–43 años' : '44–69 años'}
            </Text>
          )}
          <Text style={styles.text}>Ejercicios completados: {progress}/5</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${percent}%` }]} />
          </View>
        </>
      ) : (
        <>
          <Text style={[styles.text, { color: 'red', fontWeight: 'bold' }]}>
            No eres apto actualmente
          </Text>
          <Text style={[styles.text, { textAlign: 'center' }]}>
            Recomendamos acudir a un médico antes de iniciar actividad física.
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  text: { fontSize: 16, marginBottom: 10 },
  button: { backgroundColor: '#007AFF', padding: 12, borderRadius: 8, marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  progressBar: { width: '80%', height: 15, backgroundColor: '#ddd', borderRadius: 10, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#4CAF50' },
});
