import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Linking, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PROGRAMS = {
  '18-43': [
    {
      day: 1,
      title: 'Codo a rodillas cruzados abdominales, oblicuos y Trote suave',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Abdominales y oblicuos', url: 'https://youtube.com/shorts/k3oXwv6TU70?si=lO48FyFWA9JzUdgd', type: 'main1', time: '25 Segundos', reps: '3 series' },
        { label: 'Fase 2: Parte 2 - Trote suave', url: 'https://youtube.com/shorts/J3z9X-lqUIU?si=TXLhle_mDZKOPeaU', type: 'main2', time: '25 Segundos', reps: '1 serie' },
        { label: 'Fase 3: Estiramiento', url: 'https://youtube.com/shorts/yufn5nWvjYI?si=pUbtbnTsSf7F5xDJ', type: 'stretch', time: '1:40 min', reps: '1 serie' },
      ],
    },
    {
      day: 2,
      title: 'Sentadilla con puño y Toques posteriores de talónes',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Sentadilla con puño', url: 'https://youtube.com/shorts/lBA8VvHBf1g?si=fU2UXUJXQv52uADn', type: 'main1', time: '25 segundos', reps: '3 series' },
        { label: 'Fase 2: Parte 2 - Toques posteriores de talón', url: 'https://youtube.com/shorts/ulbLkcxEtrk?si=4onawfCYA6n66r5l', type: 'main2', time: '25 segundos', reps: '3 series' },
        { label: 'Fase 3: Estiramiento', url: 'https://youtube.com/shorts/HIb5jk0a9f4?si=DEM3v_YuTOf0axZS', type: 'stretch', time: '2 min', reps: '1 serie' },
      ],
    },
    {
      day: 3,
      title: 'Elevación lateral de pierna y Flexión de hombro y elevación de puños',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Elevación lateral de pierna', url: 'https://youtube.com/shorts/fW70klOwKvQ?si=5eIWv9zoScC8S2Ha', type: 'main1', time: '20 repeticiones', reps: '3 series' },
        { label: 'Fase 2: Parte 2 - Flexión de hombro y elevación de puños', url: 'https://youtube.com/shorts/PXZICBLNo4o?si=sRix01QYniG4mOWS', type: 'main2', time: '20 repeticiones', reps: '3 series' },
        { label: 'Fase 3: Estiramiento', url: 'https://youtube.com/shorts/7msWzZOAZ8g?si=-hUbpf4t3xvjFkQ7', type: 'stretch', time: '1 min', reps: '1 serie' },
      ],
    },
    {
      day: 4,
      title: 'Extensión de piernas y cadera, y Abrír y cerrar con flexión de codos ',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Extensión de piernas y cadera', url: 'https://youtube.com/shorts/14hzc-t9BaA?si=ZKu3I6zQmj6RbDl0', type: 'main1', time: '20 repeticiones', reps: '3 series' },
        { label: 'Fase 2: Parte 2 - Abrí y cerrar con flexión de codos', url: 'https://youtube.com/shorts/MUKZyUPw6CY?si=7Uae-EeO-Arj95gZ', type: 'main2', time: '20 repeticiones', reps: '3 series' },
        { label: 'Fase 3: Estiramiento', url: 'https://youtube.com/shorts/nBOTbl-IgX4?si=atTX3U7gqLN9Poeh', type: 'stretch', time: '3 min', reps: '1 serie' },
      ],
    },
    {
      day: 5,
      title: 'Extensión lateral de pierna y cadera y Elevación alterna de piernas en silla',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Extensión lateral de pierna y cadera', url: 'https://youtube.com/shorts/G2aNhBpQ9WY?si=R_feEDtQoZ2WyL5J', type: 'main1', time: '20 repeticiones', reps: '3 series' },
        { label: 'Fase 2: Parte 2 - Elevación alterna de piernas en silla', url: 'https://youtube.com/shorts/Y1gbCP6SUd4?si=kEaeCtFAGlpx5YyD', type: 'main2', time: '20 repeticiones', reps: '3 series' },
        { label: 'Fase 3: Estiramiento', url: 'https://youtube.com/shorts/9vQ5VElmND0?si=ELxa0KgmgDxX3T4Q', type: 'stretch', time: '3 min', reps: '1 serie' },
      ],
    },
  ],

  '44-69': [
    {
      day: 1,
      title: 'Codo a rodillas cruzados abdominales, oblicuos y Trote suave',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Abdominales y oblicuos', url: 'https://youtube.com/shorts/k3oXwv6TU70?si=lO48FyFWA9JzUdgd', type: 'main1', time: '15 Segundos', reps: '2 series' },
        { label: 'Fase 2: Parte 2 - Trote suave', url: 'https://youtube.com/shorts/J3z9X-lqUIU?si=TXLhle_mDZKOPeaU', type: 'main2', time: '20 Segundos', reps: '1 serie' },
        { label: 'Fase 3: Estiramiento', url: 'https://youtube.com/shorts/yufn5nWvjYI?si=pUbtbnTsSf7F5xDJ', type: 'stretch', time: '1:40 min', reps: '1 serie' },
      ],
    },
    {
      day: 2,
      title: 'Sentadilla con puño y Toques posteriores de talónes',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Sentadilla con puño', url: 'https://youtube.com/shorts/lBA8VvHBf1g?si=fU2UXUJXQv52uADn', type: 'main1', time: '15 segundos', reps: '2 series' },
        { label: 'Fase 2: Parte 2 - Toques posteriores de talón', url: 'https://youtube.com/shorts/ulbLkcxEtrk?si=4onawfCYA6n66r5l', type: 'main2', time: '15 segundos', reps: '2 series' },
        { label: 'Fase 3: Estiramiento', url: 'https://youtube.com/shorts/HIb5jk0a9f4?si=DEM3v_YuTOf0axZS', type: 'stretch', time: '2 min', reps: '1 serie' },
      ],
    },
    {
      day: 3,
      title: 'Elevación lateral de pierna y Flexión de hombro y elevación de puños',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Elevación lateral de pierna', url: 'https://youtube.com/shorts/fW70klOwKvQ?si=5eIWv9zoScC8S2Ha', type: 'main1', time: '15 repeticiones', reps: '2 series' },
        { label: 'Fase 2: Parte 2 - Flexión de hombro y elevación de puños', url: 'https://youtube.com/shorts/PXZICBLNo4o?si=sRix01QYniG4mOWS', type: 'main2', time: '15 repeticiones', reps: '2 series' },
        { label: 'Fase 3: Estiramiento', url: 'https://youtube.com/shorts/7msWzZOAZ8g?si=-hUbpf4t3xvjFkQ7', type: 'stretch', time: '1 min', reps: '1 serie' },
      ],
    },
    {
      day: 4,
      title: 'Extensión de piernas y cadera, y Abrír y cerrar con flexión de codos ',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Extensión de piernas y cadera', url: 'https://youtube.com/shorts/14hzc-t9BaA?si=ZKu3I6zQmj6RbDl0', type: 'main1', time: '15 repeticiones', reps: '2 series' },
        { label: 'Fase 2: Parte 2 - Abrí y cerrar con flexión de codos', url: 'https://youtube.com/shorts/MUKZyUPw6CY?si=7Uae-EeO-Arj95gZ', type: 'main2', time: '15 repeticiones', reps: '2 series' },
        { label: 'Fase 3: Estiramiento', url: ' https://youtube.com/shorts/nBOTbl-IgX4?si=atTX3U7gqLN9Poeh', type: 'stretch', time: '3 min', reps: '1 serie' },
      ],
    },
    {
      day: 5,
      title: 'Extensión lateral de pierna y cadera y Elevación alterna de piernas en silla',
      phases: [
        { label: 'Fase 1: Calentamiento', url: 'https://youtu.be/BXuo2sLo4Pc?si=-HWS7sAPEsqBw4WY', type: 'warmup', time: '5 min', reps: '1 serie' },
        { label: 'Fase 2: Parte 1 - Extensión lateral de pierna y cadera', url: 'https://youtube.com/shorts/G2aNhBpQ9WY?si=R_feEDtQoZ2WyL5J', type: 'main1', time: '15 repeticiones', reps: '2 series' },
        { label: 'Fase 2: Parte 2 - Elevación alterna de piernas en silla', url: 'https://youtube.com/shorts/Y1gbCP6SUd4?si=kEaeCtFAGlpx5YyD', type: 'main2', time: '15 repeticiones', reps: '2 series' },
        { label: 'Fase 3: Estiramiento', url: 'https://youtube.com/shorts/9vQ5VElmND0?si=ELxa0KgmgDxX3T4Q', type: 'stretch', time: '3 min', reps: '1 serie' },
      ],
    },
  ],
};

export default function ProgramScreen() {
  const [group, setGroup] = useState('18-43');
  const [isApt, setIsApt] = useState(null);
  const [completed, setCompleted] = useState([]);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    const parqData = await AsyncStorage.getItem('parq');
    const ageGroup = await AsyncStorage.getItem('ageGroup');
    const done = await AsyncStorage.getItem('completedExercises');
    if (ageGroup) setGroup(ageGroup);
    if (done) setCompleted(JSON.parse(done));
    if (parqData) {
      const parsed = JSON.parse(parqData);
      setIsApt(parsed.isApt);
    } else setIsApt(null);
  }

  async function toggleExercise(day) {
    if (!isApt) {
      Alert.alert('Solo para usuarios aptos', 'Completa la encuesta PAR-Q primero.');
      return;
    }
    let updated = [...completed];
    if (updated.includes(day)) updated = updated.filter(d => d !== day);
    else updated.push(day);
    setCompleted(updated);
    await AsyncStorage.setItem('completedExercises', JSON.stringify(updated));
  }

  const getColor = (type) => {
    switch (type) {
      case 'warmup': return '#FFA500';
      case 'main1': return '#FF4081';
      case 'main2': return '#007AFF';
      case 'stretch': return '#00E676';
      default: return '#ccc';
    }
  };

  const program = PROGRAMS[group];

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>
        Programa semanal ({group} años)
      </Text>
      <FlatList
        data={program}
        keyExtractor={item => String(item.day)}
        renderItem={({ item }) => {
          const done = completed.includes(item.day);
          return (
            <View
              style={{
                marginBottom: 20,
                borderWidth: 1,
                borderRadius: 8,
                padding: 12,
                backgroundColor: done ? '#E0FFE0' : '#fff',
              }}
            >
              <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
                Día {item.day}: {item.title}
              </Text>

              {item.phases.map((phase, idx) => (
                <View key={idx} style={{ marginVertical: 6 }}>
                  <Text style={{ fontSize: 12, color: '#555', marginBottom: 3, textAlign: 'center' }}>
                    ⏱ {phase.time} | 🔁 {phase.reps}
                  </Text>
                  <TouchableOpacity
                    onPress={() => Linking.openURL(phase.url)}
                    style={{
                      backgroundColor: getColor(phase.type),
                      padding: 10,
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '600' }}>
                      {phase.label}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}

              <TouchableOpacity
                onPress={() => toggleExercise(item.day)}
                disabled={!isApt}
                style={{
                  backgroundColor: isApt ? (done ? '#4CAF50' : '#888') : '#ccc',
                  padding: 10,
                  borderRadius: 6,
                  marginTop: 10,
                }}
              >
                <Text style={{ color: '#fff', textAlign: 'center' }}>
                  {isApt ? (done ? '✔ Completado' : 'Marcar como completado') : 'Solo lectura'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}
