import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import ParqScreen from '../screens/ParqScreen';
import ResultScreen from '../screens/ResultScreen';
import AgeSelectScreen from '../screens/AgeSelectScreen';
import ProgramScreen from '../screens/ProgramScreen';
import OptionsScreen from '../screens/OptionsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function ParqStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="PARQ" component={ParqScreen} options={{ title: 'Encuesta PAR-Q' }} />
      <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Resultado' }} />
      <Stack.Screen name="AgeSelect" component={AgeSelectScreen} options={{ title: 'Seleccionar Edad' }} />
    </Stack.Navigator>
  );
}

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Inicio') iconName = 'home';
          else if (route.name === 'Encuesta') iconName = 'heart-circle';
          else if (route.name === 'Programa') iconName = 'fitness';
          else if (route.name === 'Opciones') iconName = 'settings';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Inicio" component={HomeScreen} />
      <Tab.Screen name="Encuesta" component={ParqStack} options={{ headerShown: false }} />
      <Tab.Screen name="Programa" component={ProgramScreen} />
      <Tab.Screen name="Opciones" component={OptionsScreen} />
    </Tab.Navigator>
  );
}
