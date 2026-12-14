import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NIVELES_IMC } from '../service/NivelImcService'
import VisorNivel from './VisorNivel'

type CajaImcProps = {
    idDestacado : number
}

export default function CajaImc({idDestacado} : CajaImcProps) {
  return (
    <FlatList 
        data={NIVELES_IMC}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
            <VisorNivel nivel={item} seleccionado={item.id === idDestacado}/>
        )}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
    />
  )
}

const styles = StyleSheet.create({})