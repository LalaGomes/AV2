import 'react-native-gesture-handler'; 
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, StackScreenProps } from '@react-navigation/stack';


export type RootStackParamList = {
    Home: undefined; 
    StudentList: undefined; 
    StudentDetails: { studentId: number | string }; 
};

const Stack = createStackNavigator<RootStackParamList>();

import HomeScreen from '@/screens/HomeScreen';
import StudentListScreen from '@/screens/StudentListScreen'; 
import StudentDetailsScreen from '@/screens/StudentDetailsScreen';

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
      >
        {/* O TypeScript verifica que 'Home' não espera params */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Início', headerTitleAlign: 'center' }}
        />
        
        {/* O TypeScript verifica que 'StudentList' não espera params */}
        <Stack.Screen 
          name="StudentList" 
          component={StudentListScreen} 
          options={{ title: 'Listagem de Alunos', headerTitleAlign: 'center' }}
        />

        {/* O TypeScript verifica que 'StudentDetails' espera { studentId: id } */}
        <Stack.Screen 
          name="StudentDetails" 
          component={StudentDetailsScreen} 
          options={{ title: 'Detalhes do Aluno', headerTitleAlign: 'center' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;