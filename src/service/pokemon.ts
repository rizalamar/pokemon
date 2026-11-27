/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "../config/api";
import type { DataResponse, PokemonDetail } from "../types/pokemon.types";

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
		} catch (error: any) {
			console.error(`SERVICE: Error caught for ID ${id}. Error:`, error.response?.data || error.message);
			console.error("SERVICE: Error object details:", error); // Log seluruh objek error
			throw error;
		}
	},
};
