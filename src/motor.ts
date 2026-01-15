import { tipoCarta, puntuacionInicial } from "./modelo";


export const dameNumeroAleatorio = () => Math.floor(Math.random() * 10) + 1;

export const dameCarta = (numero: number) => {
  if (numero > 7) numero += 2;
  return numero;
};

export const valorCarta = (carta: number): number => {
  if (carta >= 10) {
    return 0.5;
  }
  return carta;
};

export const sumarPuntuacion = (puntos: number): number => {
  return puntuacionInicial.puntuacionJugador + puntos;
};

export const actualizarPuntuacionJugador = (nuevosPuntos: number) => {
  puntuacionInicial.puntuacionJugador = nuevosPuntos;
};



export const dameUrlCarta = (carta: number): string => {
  let url = "";
  switch (carta) {
    case tipoCarta.asDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/1_as-copas.jpg";
      break;
    case tipoCarta.dosDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/2_dos-copas.jpg";
      break;
    case tipoCarta.tresDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/3_tres-copas.jpg";
      break;
    case tipoCarta.cuatroDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/4_cuatro-copas.jpg";
      break;
    case tipoCarta.cincoDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/5_cinco-copas.jpg";
      break;
    case tipoCarta.seisDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/6_seis-copas.jpg";
      break;
    case tipoCarta.sieteDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/7_siete-copas.jpg";
      break;
    case tipoCarta.sotaDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/10_sota-copas.jpg";
      break;
    case tipoCarta.caballoDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/11_caballo-copas.jpg";
      break;
    case tipoCarta.reyDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/12_rey-copas.jpg";
      break;
    default:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/back.jpg";
  }
  return url
};

export const mensajePlantarse = () => {
if (puntuacionInicial.puntuacionJugador < 4) {
    return  "Has sido muy conservador.";
  } else if (puntuacionInicial.puntuacionJugador === 5) {
    return "Te ha entrado el canguelo eh?";
  } else if (puntuacionInicial.puntuacionJugador === 6 || puntuacionInicial.puntuacionJugador === 7) {
    return "Casi casi...";
  } else if (puntuacionInicial.puntuacionJugador === 7.5) {
    return "¡Lo has clavado! ¡Enhorabuena!";
  }
  return "Yo de ti, volvería a probar"
};



