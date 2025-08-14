import React from 'react';
import { SafeAreaView, FlatList, Text, View, ActivityIndicator, StyleSheet } from 'react-native';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';


const queryClient = new QueryClient();

// Função que busca dados da API
async function fetchUsuarios() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!res.ok) {
    throw new Error('Erro ao buscar usuários');
  }
  return res.json();
}

// Componente para exibir lista de usuários
function ListaUsuarios() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['usuarios'],
    queryFn: fetchUsuarios
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#000" />
        <Text>Carregando usuários...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red' }}>Erro: {error.message}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.nome}>{item.name}</Text>
          <Text>Email: {item.email}</Text>
          <Text>Cidade: {item.address.city}</Text>
        </View>
      )}
    />
  );
}


export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaView style={styles.container}>
        <ListaUsuarios />
      </SafeAreaView>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  card: { backgroundColor: '#f2f2f2', padding: 15, marginVertical: 8, borderRadius: 8 },
  nome: { fontWeight: 'bold', fontSize: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
