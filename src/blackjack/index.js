import _ from 'underscore';
import { crearDeck, pedirCarta, valorCarta, turnoCrupier, crearCartaHTML } from './usecases';


(() => {
    'use strict'

    let deck = [];
    const tipos = ['C', 'D', 'H', 'S'];
    const letras = ['A', 'J', 'Q', 'K'];
    let puntosJugador = 0;

    const btnPedir = document.querySelector('#btnPedir');
    const btnHold = document.querySelector('#btnHold');
    const btnNuevo = document.querySelector('#btnNuevo');
    const cartasJugador = document.querySelector('#jugador-cartas');
    const cartasCrupier = document.querySelector('#crupier-cartas');
    const puntosHTML = document.querySelectorAll('small');

    deck = crearDeck(tipos, letras);

    btnPedir.addEventListener('click', () => {
        const carta = pedirCarta(deck);
        puntosJugador = puntosJugador + valorCarta(carta);
        puntosHTML[0].innerText = puntosJugador;

        const imgCarta = crearCartaHTML(carta);
        cartasJugador.append(imgCarta);

        if (puntosJugador > 21) {
            btnPedir.disabled = true;
            btnHold.disabled = true;
            turnoCrupier(puntosJugador, cartasCrupier, deck);
        } else if (puntosJugador === 21) {
            btnPedir.disabled = true;
            btnHold.disabled = true;
            turnoCrupier(puntosJugador, cartasCrupier, deck);
        }
    });

    btnHold.addEventListener('click', () => {
        btnPedir.disabled = true;
        btnHold.disabled = true;
        setTimeout(() => {
            turnoCrupier(puntosJugador, cartasCrupier, deck);
        }, 70)
    });

    btnNuevo.addEventListener('click', () => {
        deck.length = 0;
        deck = crearDeck(tipos, letras);
        puntosJugador = 0;
        puntosHTML[0].innerText = 0;
        puntosHTML[4].innerText = 0;
        cartasCrupier.innerHTML = '';
        cartasJugador.innerHTML = '';
        btnPedir.disabled = false;
        btnHold.disabled = false;

    });

})();
