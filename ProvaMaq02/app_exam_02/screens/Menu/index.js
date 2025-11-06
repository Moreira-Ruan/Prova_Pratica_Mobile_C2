import React, { useEffect } from 'react'

import { FlatList, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'


// importacao da Store 
import menuStore from '../../store/Menu/MenuStore'


function Menu({ ...props }) {

  useEffect(() => {
    fetchMenu = () => {
      menuStore.getMenu();
    }
    fetchMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])


  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.nome}>{item.nome}</Text>
      <Text style={styles.preco}>{"R$ " + item.preco}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.base}>

        <View style={styles.container}>
          <Text style={styles.titulo}>Menu do Restaurante</Text>
          <FlatList
            data={menuStore.menu}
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
    marginBottom: 5,
  },
  preco: {
    fontSize: 16,
    color: '#28a745',
    marginBottom: 5,
  },
  categoria: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 5,
  },
  descricao: {
    fontSize: 14,
    color: '#343a40',
  },
});

export default observer(Menu)