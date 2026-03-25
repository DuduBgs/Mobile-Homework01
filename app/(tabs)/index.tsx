import React from 'react';
import { View, Text, Image, Button, StyleSheet, Alert } from 'react-native';
import foto from '../../assets/images/eu.jpeg';
import { TouchableOpacity } from 'react-native';
import { useFonts } from 'expo-font';
export default function App() {

  const [fontsLoaded] = useFonts({
  Poppins: require('../../assets/fonts/Poppins-Regular.ttf'),
  PoppinsBold: require('../../assets/fonts/Poppins-Bold.ttf'),
  PoppinsItalic: require('../../assets/fonts/Poppins-Italic.ttf')
});

if (!fontsLoaded) {
  return null;
}

  function mostrarMensagem() {
    Alert.alert("Bem-vindo ao meu app!");
  }

  return (
    <View style={styles.container}>
      
      <Image
        source={foto}
        style={styles.imagem}
      />

      <Text style={styles.nome}>Eduardo Cunha Borges</Text>

      <Text style={styles.curso}>Desenvolvedor Front-End</Text>

      <Text style={styles.frase}>
        "Nunca desista dos seus objetivos 🚀"
      </Text>

      <View>
        <TouchableOpacity style={styles.botaoCustom} onPress={mostrarMensagem}>
          <Text style={styles.textoBotao}>Clique aqui</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5F7462',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  imagem: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },

  nome: {
    fontSize: 24,
    color: '#ffffff',
    fontFamily: 'PoppinsBold',
  },

  curso: {
    fontSize: 18,
    color: '#000000',
    fontFamily: 'Poppins',
  },

  frase: {
    fontSize: 16,
    fontFamily: 'PoppinsItalic',
    color: '#000000',
    textAlign: 'center',
    marginVertical: 10,
  },

  botaoCustom: {
  backgroundColor: '#ffffff',
  borderRadius: 25,
  paddingVertical: 12,
  paddingHorizontal: 20,
  alignItems: 'center',
},

textoBotao: {
  color: '#5F7462',
  fontSize: 16,
  fontFamily: 'Poppins',
},
});