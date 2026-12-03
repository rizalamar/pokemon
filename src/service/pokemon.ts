import axios from "axios";
import { api } from "../config/api";
import type {
	AbilityDetail,
	DataResponse,
	EvolutionChain,
	PokemonDetail,
	PokemonSpecies,
} from "../types/pokemon.types";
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
	getPokemonEvolutionChain: async (url: string): Promise<EvolutionChain> => {
		try {
			const response = await axios.get<EvolutionChain>(url);
			return response.data;
		} catch (error: unknown) {
			logServiceError(`Evolution Chain error `, error);
			throw error;
		}
	},
	getAbilityDetail: async (url: string): Promise<AbilityDetail> => {
		try {
			const response = await axios.get<AbilityDetail>(url);
			console.log("🚀 ~ response:", response.data);
			return response.data;
		} catch (error: unknown) {
			logServiceError(`Ability Error: `, error);
			throw error;
		}
	},
};
