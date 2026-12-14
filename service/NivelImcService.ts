import datos from "../data/imc.json";
import { NivelImc, NivelesImc } from "../model/NivelImc";

export const NIVELES_IMC: NivelesImc = datos;


export function getNivel(imc: number): NivelImc {
  const nivel = NIVELES_IMC.find((n) => imc >= n.extremoInferior && imc <= n.extremoSuperior);
  if (!nivel) {
    throw new Error("Nivel de IMC no encontrado");
  }
  return nivel;
}