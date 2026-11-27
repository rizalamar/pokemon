import { TYPE_STYLES } from "../constants/pokemonTypes";
import type { PokemonTypes } from "../types/pokemon.types";

export const extractSingleId = (url: string): string | null => {
	const parts = url.split("/").filter(Boolean);
	const lastPart = parts[parts.length - 1];
	if (!lastPart) return null;
	return lastPart;
};

export const extractPokemonIds = (urls: string[]): string[] => {
	return urls.map((url) => extractSingleId(url)).filter((id): id is string => id !== null);
};

export const getSpriteUrl = (id: string): string | null => {
	return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
};

export const getBgByPokemon = (types: PokemonTypes[]) => {
	const SOFT_ALPHA = 26;
	const pokemonTypes = types.map((t) => t.type.name);
	if (pokemonTypes.length > 1) {
		const backgrounds = pokemonTypes.map((type) => {
			return TYPE_STYLES[type]?.bg ?? TYPE_STYLES["normal"].bg;
		});
		return `linear-gradient(135deg, ${backgrounds[0]}${SOFT_ALPHA}, ${backgrounds[1]}${SOFT_ALPHA})`;
	} else if (pokemonTypes.length === 1) {
		const firstColor = TYPE_STYLES[pokemonTypes[0]].bg || TYPE_STYLES["normal"].bg;
		return `${firstColor}${SOFT_ALPHA}`;
	}
	return `${TYPE_STYLES["normal"].bg}${SOFT_ALPHA - 12}`;
};
