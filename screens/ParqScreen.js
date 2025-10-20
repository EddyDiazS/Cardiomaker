import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const QUESTIONS = [
  '¿Alguna vez su médico le ha indicado que tiene un problema cardiovascular?',
  '¿Sufre de dolores frecuentes en el pecho al realizar actividad física?',
  '¿Le ha dolido el pecho en reposo el último mes?',
  '¿Pierde el equilibrio o ha perdido el conocimiento?',
  '¿Tiene problemas articulares que podrían agravarse con el ejercicio?',
  '¿Le receta su médico medicamentos para la presión o el corazón?',
  '¿Existe alguna otra razón médica para no hacer ejercicio?',
];

export default function ParqScreen({ navigation }) {
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));

  function toggleAnswer(index, value) {
    const copy = [...answers];
    copy[index] = value;
    setAnswers(copy);
  }

  function evaluate() {
    const anyYes = answers.some(a => a === true);
    const isApt = !anyYes;
    const payload = { answers, isApt, completedAt: new Date().toISOString() };
    AsyncStorage.setItem('parq', JSON.stringify(payload)).then(() => {
      navigation.replace('Result', { isApt });
    });
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>Encuesta PAR-Q</Text>
      {QUESTIONS.map((q, i) => (
        <View key={i} style={{ marginBottom: 12, padding: 10, borderWidth: 1, borderRadius: 6 }}>
          <Text style={{ marginBottom: 8 }}>{i + 1}. {q}</Text>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              onPress={() => toggleAnswer(i, true)}
              style={{ marginRight: 8, padding: 8, backgroundColor: answers[i] === true ? '#8fd3ff' : '#eee', borderRadius: 6 }}>
              <Text>SÍ</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => toggleAnswer(i, false)}
              style={{ padding: 8, backgroundColor: answers[i] === false ? '#8fd3ff' : '#eee', borderRadius: 6 }}>
              <Text>NO</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
      <Button title="Enviar" onPress={evaluate} />
    </ScrollView>
  );
}
