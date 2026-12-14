import { ColorValue } from "react-native"

export type NivelImc = {
  id: number;
  extremoInferior: number;
  extremoSuperior: number;
  categoria: string;
  consejo: string;
  color: ColorValue;
};

export type NivelesImc = NivelImc[];