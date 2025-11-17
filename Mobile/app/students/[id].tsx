import React, { useState, useEffect } from 'react';
import { StyleSheet, ActivityIndicator, ScrollView, Platform, TouchableOpacity } from 'react-native'; // CORREÇÃO 1: Adicionar TouchableOpacity
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { aluno } from '@/types';
import api from '@/api/api';

export default function StudentDetailsScreen() {
  // Captura o ID da URL, que é o nome dinâmico do arquivo ([id])
  const { id } = useLocalSearchParams();
  // Garante que o ID seja uma string ou null
  const studentId = typeof id === 'string' ? id : null;

  // CORREÇÃO 2: Alterar 'aluno' para 'Aluno' (Type/Interface)
  const [student, setStudent] = useState<aluno | null>(null); 
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudentDetails = async () => {
      if (!studentId) {
        setError("ID do aluno não fornecido.");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
      
        const response = await api.get<aluno>(`alunos/${studentId}`); 
        setStudent(response.data);
      } catch (err) {
        console.error(`Erro ao buscar aluno ID ${studentId}:`, err);
        setError(`Não foi possível carregar os detalhes do aluno ID ${studentId}.`);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentDetails();
  
  }, [studentId]);

  if (loading) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <ThemedText style={styles.loadingText}>Carregando detalhes...</ThemedText>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.centerContainer}>
        <Stack.Screen options={{ title: "Erro" }} />
        <ThemedText style={styles.errorText} type="subtitle">Erro: {error}</ThemedText>
        <TouchableOpacity onPress={() => router.back()} style={styles.button}>
          <ThemedText style={styles.buttonText}>Voltar</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      {/* Configura o título do cabeçalho dinamicamente */}
      <Stack.Screen options={{ title: student?.nome || "Detalhes" }} />
      
      <ThemedView style={styles.card}>
        <ThemedText style={styles.detailLabel} type="defaultSemiBold">Nome:</ThemedText>
        <ThemedText style={styles.detailValue} type="default">{student?.nome || 'N/A'}</ThemedText>
        
        <ThemedView style={styles.divider} />

        <ThemedText style={styles.detailLabel} type="defaultSemiBold">Matrícula:</ThemedText>
        <ThemedText style={styles.detailValue} type="default">{student?.matricula || 'N/A'}</ThemedText>
        
        <ThemedView style={styles.divider} />

        <ThemedText style={styles.detailLabel} type="defaultSemiBold">Email:</ThemedText>
        <ThemedText style={styles.detailValue} type="default">{student?.email || 'N/A'}</ThemedText>
      </ThemedView>
      
      <TouchableOpacity onPress={() => router.back()} style={styles.button}>
          <ThemedText style={styles.buttonText}>Voltar</ThemedText>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: Platform.OS === 'web' ? '#eef2f6' : 'transparent',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  loadingText: {
    marginTop: 10,
    color: '#3498db',
  },
  errorText: {
    color: '#e74c3c',
    fontSize: 18,
    marginBottom: 20,
  },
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
    maxWidth: 600,
    marginBottom: 30,
  },
  detailLabel: {
    fontSize: 16,
    marginTop: 15,
    marginBottom: 5,
    color: '#34495e',
  },
  detailValue: {
    fontSize: 18,
    color: '#2c3e50',
    paddingBottom: 5,
  },
  divider: {
    borderBottomColor: '#ecf0f1',
    borderBottomWidth: 1,
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#3498db',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    width: '80%',
    maxWidth: 400, // Adicionando max-width para melhor visualização
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  }
});