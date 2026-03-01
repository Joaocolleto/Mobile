import { StyleSheet, Text, View,Button  } from 'react-native';
import React, { useState } from 'react';


export default function App() {
  const [mostrarTexto, setMostrarTexto] = useState(false);
  return (
    <View style={styles.container}>
      
  <Button
        title={mostrarTexto ? "Esconder" : "Mostrar"}
        onPress={() => setMostrarTexto(!mostrarTexto)} 
      />
      
      
      {mostrarTexto ? (
        <Text style={styles.texto}>Alerta de chuva forte</Text>
      ) : null}
      
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
