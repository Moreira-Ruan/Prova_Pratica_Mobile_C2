import React, { useEffect } from 'react'

import { FlatList, StyleSheet, Text,  View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'


// importacao da Store 
import bookStore from '../../store/books/BookStore'


function Books({ ...props }) {

  useEffect(() => {  
      fetchBooks = () => {
        bookStore.getBooks()          
      }
      fetchBooks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])


   const renderItem = ({ item }) => (
      <View style={styles.card}>        
        <Text style={styles.preco}>{'R$ '+ item.preco}</Text>        
        <Text style={styles.autor}>{item.autor}</Text>
      </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.base}>              
        <View style={styles.container}>
        <Text style={styles.titulo}>Livros Computação</Text>
        <FlatList
          data={bookStore.livros}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />        
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,    
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  preco: {
    fontSize: 16,
    color: '#28a745',
    marginBottom: 5,
    textAlign: 'right',
    marginRight: 10,
  },
  categoria: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 5,
  },
  autor: {
    fontSize: 14,
    color: '#343a40',
  },
});

export default observer(Books)