
/**
 * 
 * @param {string} nombre 
 * @param {string} imagen 
 * @param {string} tipo 
 * @param {number} peso 
 * @param {number} altura 
 * @returns {HTMLElement}
 */
export const pokeId = (nombre, tipo, peso, altura, imagen) => {
    const poke = document.getElementById('pokemon');
    poke.innerHTML += `
        <h1>${nombre}</h1>
        <img src="${imagen}" />
        <p><strong>Tipo:</strong> ${tipo}</p>
        <p><strong>Peso:</strong> ${peso} hectogramos</p>
        <p><strong>Altura:</strong> ${altura} decimetros</p>
    `;
    return poke;
}
           