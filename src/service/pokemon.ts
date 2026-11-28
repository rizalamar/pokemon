import { api } from "../config/api";
import type { DataResponse, PokemonDetail, PokemonSpecies } from "../types/pokemon.types";
import { logServiceError } from "../utils/helper";

export const pokemonService = {
	getAllPokemonList: async (limit: number, offset: number): Promise<DataResponse> => {
		const response = await api.get<DataResponse>(`/pokemon`, {
			params: {
				limit,
				offset,
			},
		});
		return response.data;
	},
	getPokemonDetail: async (id: string): Promise<PokemonDetail> => {
		try {
			const response = await api.get<PokemonDetail>(`pokemon/${id}`);
			return response.data;
		} catch (error: unknown) {
			logServiceError(`Detail ID ${id}: `, error);
			throw error;
		}
	},
	getPokemonSpecies: async (id: string): Promise<PokemonSpecies> => {
		try {
			const response = await api.get<PokemonSpecies>(`pokemon-species/${id}`);
			return response.data;
		} catch (error: unknown) {
			logServiceError(`Species ID ${id}: `, error);
			throw error;
		}
	},
};
