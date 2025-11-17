import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';

import { aluno } from '../types'; 

import { fetchStudents} from '../api/api';

import { RootStackParamList } from '@/App'; 

type StudentListScreenProps = StackScreenProps<RootStackParamList, 'StudentList'>;

const StudentListScreen: React.FC<StudentListScreenProps> = ({ navigation }) => {
  const [students, setStudents] = useState<aluno[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadStudents = async () => {
      try {
        setIsLoading(true);
        const data = await fetchStudents(); 
        setStudents(data);
        setError(null);
      } catch (err: any) {
        setError('Não foi possível carregar a lista de alunos. Verifique a API/Rede.'); 
      } finally {
        setIsLoading(false);
      }
    };

    loadStudents();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>Carregando lista de alunos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Erro: {error}</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: aluno }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate('StudentDetails', { studentId: item.id })}
    >
      <Text style={styles.nameText}>{item.nome}</Text>
      <Text style={styles.matriculaText}>Matrícula: {item.matricula}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {students.length === 0 ? (
        <View style={styles.centerContainer}>
            <Text>Nenhum aluno encontrado.</Text>
        </View>
      ) : (
        <FlatList
          data={students}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, color: '#3498db' },
  errorText: { color: 'red', fontSize: 16, textAlign: 'center', marginHorizontal: 20 },
  itemContainer: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee', backgroundColor: '#fff' },
  nameText: { fontSize: 18, fontWeight: 'bold' },
  matriculaText: { fontSize: 14, color: '#666' },
});

export default StudentListScreen;