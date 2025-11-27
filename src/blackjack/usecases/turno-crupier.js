import { crearCartaHTML, pedirCarta, valorCarta } from "./";
import { incrementarEmpatadas, incrementarGanadas, incrementarPerdidas, partidasEmpatadasGlobal, partidasPerdidasGlobal, partidasGanadasGlobal } from "./contadores-globales";

/**
 * Esta funcion juega como el crupier sacando cartas
 * @param {Number} puntosJugador necesarios para ganar ej: '18'
 * @param {HTMLElement} elemento para mostrar los puntos
 * @param {HTMLElement} cartasCrupier element para mostrar las cartas
 * @param {Array<String>} deck necesario para sacar cartas
 */

export const turnoCrupier = (puntosJugador, cartasCrupier, deck = []) => {

    let puntosCrupier = 0;
    const puntosHTML = document.querySelectorAll('small');

    setTimeout(() => {
        do {
            const carta = pedirCarta(deck);
            puntosCrupier = puntosCrupier + valorCarta(carta);
            puntosHTML[4].innerText = puntosCrupier;

            const imgCarta = crearCartaHTML(carta);
            cartasCrupier.append(imgCarta);

            if ((puntosJugador > 21) && puntosCrupier >= 18) {
                break;
            }

        } while (puntosCrupier < 18 && puntosCrupier <= 21);
    }, 250);

    setTimeout(() => {
        if (puntosCrupier === puntosJugador) {
            alert('EMPATE');
            incrementarEmpatadas();
            puntosHTML[2].innerText = partidasEmpatadasGlobal;
        } else if ((puntosJugador > 21) && puntosCrupier >= 18) {
            alert('CASA GANA');
            incrementarPerdidas();
            puntosHTML[3].innerText = partidasPerdidasGlobal;
        } else if (puntosCrupier > 21) {
            alert('GANASTE');
            incrementarGanadas();
            puntosHTML[1].innerText = partidasGanadasGlobal;
        } else if ((puntosCrupier > puntosJugador) && puntosCrupier <= 21) {
            alert('CRUPIER GANA');
            incrementarPerdidas();
            puntosHTML[3].innerText = partidasPerdidasGlobal;
        } else if ((puntosJugador <= 21) && puntosCrupier < puntosJugador) {
            alert('GANASTE');
            incrementarGanadas();
            puntosHTML[1].innerText = partidasGanadasGlobal;
        }
    }, 650);

};