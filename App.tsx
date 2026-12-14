import { Alert, Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CuadroTexto from './components/CuadroTexto';
import Boton from './components/Boton';
import { getNivel } from './service/NivelImcService';
import Resultado from './components/Resultado';


const REGEX_NUMERO = /^\d+([.,]\d{1,2})?$/;

export default function App() {

  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [imc, setImc] = useState<number>(-1);

  const calcularImc = () => {
    if (!REGEX_NUMERO.test(peso)) {
      Alert.alert("Dato incorrecto", "El peso debe ser un número positivo con hasta 2 decimales")
    } else if (!REGEX_NUMERO.test(altura)) {
      Alert.alert("Dato incorrecto", "La altura debe ser un número positivo con hasta 2 decimales")
    } else {
      const pesoNum = parseFloat(peso.replace(",", "."));
      const alturaNum = parseFloat(altura.replace(",", "."));
      
      const imc = pesoNum / (alturaNum * alturaNum);
      setImc(imc)
      console.log(`IMC : ${imc}`);
      console.log(`Nivel : `, getNivel(imc))
    }
  }

  return (
    <View style={{flex:1}}>
      <View style={styles.contenedorPrincipal}>
        <Text style={styles.titulo}>
          Calculadora IMC
        </Text>
        <CuadroTexto 
          icono='scale-bathroom' 
          placeholder='Introduce tu peso en kilos' 
          value={peso} 
          onChangeText={setPeso}
        />

        <CuadroTexto 
          icono='human-male-height' 
          placeholder='Introduce tu altura en metros' 
          value={altura} 
          onChangeText={setAltura}
        />

        <Boton texto='Calcular IMC' onPress={calcularImc}/>
      </View>

      {imc !== -1 && <Pressable style={styles.overlay} />}

        <Modal
        visible={imc !== -1}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setImc(-1)}
      >
        <Pressable style={{ flex: 1 }} onPress={() => setImc(-1)} />
        <View style={styles.pestaña}>
          {imc !== -1 && <Resultado imc={imc} />}
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal :{
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    padding: 20,
    gap: 16,
    backgroundColor: "#F0F4F8",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937",
    marginTop: 32,
    marginBottom: 16,
  },
  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 80,
  },
  pestaña: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: "70%",
    backgroundColor: "white",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 10,
  }
})