import {actualizarPuntuacionJugador,dameCarta,dameNumeroAleatorio,dameUrlCarta,mensajePlantarse,sumarPuntuacion,valorCarta,} from "./motor"
import{puntuacionInicial} from "./modelo";

const obtenerBoton = (id: string): HTMLButtonElement | null => {
  const elemento = document.getElementById(id);
  return elemento instanceof HTMLButtonElement ? elemento : null;
};

const obtenerImagen = (id: string): HTMLImageElement | null =>{
  const elemento = document.getElementById(id);
  return elemento instanceof HTMLImageElement ? elemento : null;
};

const obtenerParrafo = (id: string): HTMLParagraphElement | null =>{
  const elemento = document.getElementById(id);
  return elemento instanceof HTMLParagraphElement ? elemento : null;
};

const muestraPuntuacion = () => {
  if (parrafoPuntuacion) parrafoPuntuacion.textContent = `Puntuación: ${puntuacionInicial.puntuacionJugador}`;
};

const pedirCarta = () => {
  const numeroAleatorio = dameNumeroAleatorio();
  const carta = dameCarta(numeroAleatorio);
  const urlCarta = dameUrlCarta(carta);
  mostrarCarta(urlCarta);
  const puntosCarta = valorCarta(carta);
  const puntosSumados = sumarPuntuacion(puntosCarta);
  actualizarPuntuacionJugador(puntosSumados);
  muestraPuntuacion();
  gestionarPartida();
  
};

const gestionarPartida = () => {
  if (puntuacionInicial.puntuacionJugador === 7.5 ) {
    alert ('He ganado la partida');

    if (botonPedirCarta) {
      botonPedirCarta.disabled = true;
    }

    if (botonMePlanto) {
      botonMePlanto.disabled = true;
    }
  } else if (puntuacionInicial.puntuacionJugador > 7.5) {
    alert ('He perdido la partida');

    if (botonPedirCarta) {
      botonPedirCarta.disabled = true;
    }

    if (botonMePlanto) {
      botonMePlanto.disabled = true;
    }
  }
};

const mostrarCarta = (url: string) => {
  if (imagenCarta) {
    imagenCarta.src = url;
  }
};

const plantarse = () => {
  if (botonMePlanto) {
  botonMePlanto.disabled = true;
}
if (botonQueHabriaPasado) {
  botonQueHabriaPasado.disabled = false;
}
   if (botonPedirCarta) {
   botonPedirCarta.disabled = true;
   }
  const mensaje = mensajePlantarse ();
  alert(mensaje);
};

const nuevaPartida = () => {
  actualizarPuntuacionJugador(0);
  muestraPuntuacion();
  mostrarCarta("https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/back.jpg")
  if (botonMePlanto) botonMePlanto.disabled = false;
  if (botonPedirCarta) botonPedirCarta.disabled = false;
  if (botonQueHabriaPasado) botonQueHabriaPasado.disabled = true;
};


const botonPedirCarta = obtenerBoton("pedir-carta");
const botonMePlanto = obtenerBoton("me-planto");
const botonNuevaPartida = obtenerBoton("nueva-partida");
const imagenCarta = obtenerImagen("carta");
const parrafoPuntuacion = obtenerParrafo("puntuacion");
const botonQueHabriaPasado= obtenerBoton("que-habria-pasado");

export const boton = () => {
  if (botonQueHabriaPasado){
  botonQueHabriaPasado.disabled= true;
};

if (botonQueHabriaPasado) {
  botonQueHabriaPasado.addEventListener("click", pedirCarta)
};
if (botonPedirCarta) {
  botonPedirCarta.addEventListener("click", pedirCarta);
};
if (botonMePlanto) {
  botonMePlanto.addEventListener("click", plantarse);
};
if (botonNuevaPartida) {
  botonNuevaPartida.addEventListener("click", nuevaPartida);
};
};



