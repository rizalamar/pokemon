import axios from "axios";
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
	const SOFT_ALPHA = 40;
	const pokemonTypes = types.map((t) => t.type.name);
	if (pokemonTypes.length >= 1) {
		const firstColor = TYPE_STYLES[pokemonTypes[0]].bg || TYPE_STYLES["normal"].bg;
		return `linear-gradient(135deg, ${firstColor}${SOFT_ALPHA}, transparent)`;
	}
	return `${TYPE_STYLES["normal"].bg}${SOFT_ALPHA}`;
};

export const logServiceError = (context: string, error: unknown) => {
	if (axios.isAxiosError(error)) {
		console.error(`SERVICE:[${context}]:`, error.response?.data || error.message);
		return;
	}

	if (error instanceof Error) {
		console.error(`SERVICE:[${context}]:`, error.message);
	}

	console.error(`SERVICE [${context}]: Unknown error`, error);
};
