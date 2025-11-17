import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, ScrollView, Button } from 'react-native'; 
import { StackScreenProps } from '@react-navigation/stack'; 

import { aluno } from '@/types'; 

import { fetchStudentDetails } from '../api/api'; 

import { RootStackParamList } from '@/App'; 

type StudentDetailsScreenProps = StackScreenProps<RootStackParamList, 'StudentDetails'>;

const StudentDetailsScreen: React.FC<StudentDetailsScreenProps> = ({ route, navigation }) => {
  const { studentId } = route.params; 

  const [student, setStudent] = useState<aluno | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    navigation.setOptions({ 
        title: student?.nome || "Detalhes do Aluno"
    });
  }, [student, navigation]);


  useEffect(() => {
    const loadStudentDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchStudentDetails(studentId); 
        setStudent(data);
        setError(null);
      } catch (err) {
        console.error(`Erro ao buscar aluno ID ${studentId}:`, err);
        setError(`Não foi possível carregar os detalhes do aluno ID ${studentId}.`);
      } finally {
        setLoading(false);
      }
    };

    if (studentId) {
      loadStudentDetails();
    } else {
      setError("ID do aluno não fornecido.");
      setLoading(false);
    }
  }, [studentId]);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>Carregando detalhes...</Text>
      </View>
    );
  }

  if (error || !student) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>
            {error || 'Aluno não encontrado.'}
        </Text>
        <Button 
            title="Voltar à Lista"
            onPress={() => navigation.goBack()}
            color="#3498db"
        />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.card}>
        <Text style={styles.detailLabel}>Nome:</Text>
        <Text style={styles.detailValue}>{student.nome}</Text>
        
        <View style={styles.divider} />

        <Text style={styles.detailLabel}>Matrícula:</Text>
        <Text style={styles.detailValue}>{student.matricula}</Text>
        
        <View style={styles.divider} />

        <Text style={styles.detailLabel}>Email:</Text>
        <Text style={styles.detailValue}>{student.email || 'N/A'}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: { marginTop: 10, color: '#3498db' },
  errorText: { color: 'red', fontSize: 16, textAlign: 'center', marginHorizontal: 20, marginBottom: 15 },
  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
    width: '100%',
  },
  detailLabel: { fontSize: 16, marginTop: 15, marginBottom: 5, color: '#34495e' },
  detailValue: { fontSize: 18, color: '#2c3e50', paddingBottom: 5 },
  divider: { borderBottomColor: '#ecf0f1', borderBottomWidth: 1, marginVertical: 10 },
});

export default StudentDetailsScreen;