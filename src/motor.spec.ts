import {valorCarta, sumarPuntuacion, actualizarPuntuacionJugador} from './motor';
import {puntuacionInicial} from './modelo';


describe ('valorCarta', () => {
    it ('debe devolver 0.5 para cartas 10, 11, 12', () => {
    const resultadoEsperado : number = 0.5;
        
    expect(valorCarta(10)).toBe(resultadoEsperado);
    expect(valorCarta(11)).toBe(resultadoEsperado);
    expect(valorCarta(12)).toBe(resultadoEsperado);
       
    });

    it ('debe devolver el mismo valor para cartas de 1 a 7', () => {
        const resultadoEsperadoCarta1 : number = 1;
        const resultadoEsperadoCarta5 : number = 5;
        const resultadoEsperadoCarta7 : number = 7;

        expect(valorCarta(1)).toBe(resultadoEsperadoCarta1);
        expect(valorCarta(5)).toBe(resultadoEsperadoCarta5);
        expect(valorCarta(7)).toBe(resultadoEsperadoCarta7);
    });
    
});

describe ('sumarPuntuacion', () => {
    it ('debe devolver la suma correcta de puntos', () => {
        const puntosIniciales : number = 0;
        const sumaPuntos : number = 5;

        const resultadoEsperado : number = puntosIniciales + sumaPuntos;

        expect(sumarPuntuacion(sumaPuntos)).toBe(resultadoEsperado);
    });
});

describe('actualizarPuntuacionJugador', () => {
  it('debe actualizar la puntuacion del jugador correctamente', () => {
    puntuacionInicial.puntuacionJugador = 3;

    const nuevosPuntos = 5;
    const resultadoEsperado = 8;

    expect(actualizarPuntuacionJugador(nuevosPuntos)).toBe(resultadoEsperado);
  });
});
