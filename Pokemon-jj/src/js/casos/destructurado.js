import { pokeId } from "../casos/poke-id";

export const destruturation = (data) => {
    pokeId(
            data.name,
            data.types.map(t => t.type.name).join(', '),
            data.weight,
            data.height,
            data.sprites.front_default
            )
}