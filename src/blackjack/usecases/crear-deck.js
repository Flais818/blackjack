import _ from 'underscore'
/**
 * Funcion para un nuevo deck
 * @param {Array<String>} tiposCarta ej: ['C', 'D', 'H', 'S']
 * @param {Array<String>} tiposEspeciales ej: ['A', 'J', 'Q', 'K']
 * @returns {Array<String>} retorna un array de strings como un deck ['4C', '4D', '4H', '4S'...]
 */
export const crearDeck = (tiposCarta, tiposEspeciales) => {

    let deck = [];

    for (let i = 2; i <= 10; i++) {
        for (let tipo of tiposCarta) {
            deck.push(i + tipo);
        }
    }

    for (let tipo of tiposCarta) {
        for (let especiales of tiposEspeciales) {
            deck.push(especiales + tipo);
        }
    }

    deck = _.shuffle(deck);
    return deck;
}