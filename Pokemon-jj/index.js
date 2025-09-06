import { pokeId,destruturation } from "./src/js/casos/index-barril";

// encuentra al pokemon
const fetchGet = async(nombre) => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
      if(!res.ok){
        throw new Error('Pokémon no encontrado'); // lanza error para manejarlo con try/catch
    }
    const data = await res.json();
    return data;
};

const pokeListe = [];

const pokeList = (data) =>{
        const poke = data;
        pokeListe.push(poke)
    };

const pokedesk = async() => {
    // html
    const btnBuscar = document.querySelector('#buscar');
    const element  = document.querySelector('#pokemon');    
    const btnHistorial = document.createElement('button')
    btnHistorial.innerText = 'Historial';
    const div = document.querySelector('.busqueda');
    div.append(btnHistorial);

    
    
    /**
     * 
     * @param {object} data pokemon
     * @returns {object<string>}
     */
    const renderPokemon =(data) =>{
        if (!data) {
            console.log('Error: data obligatoria');
            return;
        }
        destruturation(data)
    }

    const renderError = () =>{
        element.innerHTML = 'Error: pokemon not found';
    }
    btnHistorial.addEventListener('click', () => {
        element.innerHTML= '';
        pokeListe.forEach(poke => destruturation(poke))
    })
    
    btnBuscar.addEventListener('click', async() =>{
        element.innerHTML = 'Loading...'
        const nombrePoke = document.querySelector('#nombrePokemon').value.toLowerCase();
        element.innerHTML= '';
        try {
            const data = await fetchGet(nombrePoke); 
            renderPokemon(data);
            pokeList(data);
        } catch (err) {
            renderError();
        }
    })
    
};

pokedesk();

