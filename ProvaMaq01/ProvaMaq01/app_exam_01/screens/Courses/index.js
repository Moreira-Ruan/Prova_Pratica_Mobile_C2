import React, { useEffect } from 'react'

import { FlatList, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'


// importacao da Store 
import coursesStore from '../../store/Courses/CoursesStore'


function Courses({ ...props }) {

  useEffect(() => {
    fetchCourses = () => {
      coursesStore.getCourses()
    }
    fetchCourses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])


  const renderItem = ({ item }) => (
    <View style={styles.cursoContainer}>
      <Text style={styles.cursoNome}>{item.nome}</Text>
      <Text style={styles.cursoCodigo}>{item.codigo}</Text>
      <Text style={styles.departamento}>{item.departamento}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.base}>

        <View style={styles.container}>
          <Text style={styles.titulo}>Cursos da Universidade</Text>
          <FlatList
            data={coursesStore.courses}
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
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  cursoContainer: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    elevation: 2,
  },
  cursoNome: {
    fontSize: 16,
    fontWeight: '600',
  },
  cursoCodigo: {
    fontSize: 12,
    fontWeight: '900',
  },
  departamento: {
    fontSize: 14,
    color: '#555',
  },
});

export default observer(Courses)