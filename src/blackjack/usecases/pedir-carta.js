
/**
 * Esta funcion retorna un tipo de carta del arreglo 
 * de strings que es el deck
 * @param {Array<String>} recibe un deck
 * @returns {String}carta ej: '4S'
 */

export const pedirCarta = (deck) => {

    if (deck.length === 0 || !deck) {
        throw 'No hay cartas en el deck';
    }

    const carta = deck.pop();

    return carta;
}