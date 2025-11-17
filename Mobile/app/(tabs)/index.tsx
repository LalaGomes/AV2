import React, { useState, useEffect } from 'react';
import { StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link, router } from 'expo-router'; // Importa o router
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { aluno } from '@/types'; // Importa a tipagem
import api from '@/api/api'; // Importa a API
import { HelloWave } from '@/components/hello-wave';

// O nome da função deve ser o nome da rota (index)
export default function StudentListScreen() {
  const [students, setStudents] = useState<aluno[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const response = await api.get<aluno[]>('alunos'); 
        setStudents(response.data);
      } catch (err) {
        console.error("Erro ao buscar alunos:", err);
        setError("Não foi possível carregar a lista de alunos. Verifique a API.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const renderItem = ({ item: student }: { item: aluno }) => (
    <TouchableOpacity
      style={styles.listItem}
      // Navega para a rota dinâmica: /students/[id]
      onPress={() => router.push(`/students/${student.id}` as any)} 
    >
      <ThemedText style={styles.studentName} type="defaultSemiBold">
        {student.nome || `Aluno ID: ${student.id}`}
      </ThemedText>
      <ThemedText style={styles.studentMatricula} type="default">
        Matrícula: {student.matricula || 'N/A'}
      </ThemedText>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <ThemedText style={styles.loadingText}>Carregando alunos...</ThemedText>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ThemedText style={styles.errorText} type="subtitle">Erro: {error}</ThemedText>
        <Link href="/">
          <ThemedText type="link">Tentar novamente</ThemedText>
        </Link>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Listagem de Alunos <HelloWave />
      </ThemedText>
      <FlatList
        data={students}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
    paddingHorizontal: 10,
  },
  title: {
    padding: 10,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#3498db',
  },
  errorText: {
    color: '#e74c3c',
    marginBottom: 20,
  },
  list: {
    width: '100%',
  },
  listItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 6,
    marginHorizontal: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 4,
  },
  studentName: {
    fontSize: 18,
    color: '#2c3e50',
  },
  studentMatricula: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  }
});