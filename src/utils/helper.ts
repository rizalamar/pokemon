import axios from "axios";
import { TYPE_STYLES } from "../constants/pokemonTypes";
import type { ChainLink, PokemonTypes } from "../types/pokemon.types";
import type { ApiErrorPayload } from "../types/error.types";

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

export const extractApiError = (
	error: unknown,
	fallbackMessage = "An error occored while loading data"
): ApiErrorPayload => {
	if (axios.isAxiosError(error)) {
		const data = error.response?.data || error.message || fallbackMessage;
		return {
			message: data?.message,
			status: error.response?.status,
			code: data?.code,
		};
	}

	if (error instanceof Error) {
		return {
			message: error.message || fallbackMessage,
		};
	}

	return {
		message: fallbackMessage,
	};
};

export const flattenEvolution = (chain: ChainLink) => {
	let results: { id: string; name: string }[] = [];
	const id = extractSingleId(chain.species.url);
	if (id) {
		results.push({ id, name: chain.species.name });
	}

	if (chain.evolves_to.length > 0) {
		for (const evolution of chain.evolves_to) {
			console.log("🚀 ~ flattenEvolution ~ evolution:", evolution);
			const nextResults = flattenEvolution(evolution);
			console.log("🚀 ~ flattenEvolution ~ nextResults:", nextResults);
			results = [...results, ...nextResults];
		}
	}

	console.log("🚀 ~ flattenEvolution ~ results:", results);
	return results;
};
