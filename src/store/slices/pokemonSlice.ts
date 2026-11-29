import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { DataResponse, PokemonDetail, PokemonSpecies } from "../../types/pokemon.types";
import { pokemonService } from "../../service/pokemon";
import { extractApiError } from "../../utils/helper";

interface FetchParams {
	limit: number;
	offset: number;
}

interface PokemonState {
	pokemonList: DataResponse | null;
	detailsById: Record<string, PokemonDetail>;
	speciesById: Record<string, PokemonSpecies>;
	loading: boolean;
	error: string | null;
}

const initialState: PokemonState = {
	pokemonList: null,
	detailsById: {},
	speciesById: {},
	loading: false,
	error: null,
};

export const fetchPokemons = createAsyncThunk(
	"pokemon/getPokemonAll",
	async ({ limit, offset }: FetchParams, { rejectWithValue }) => {
		try {
			const response = await pokemonService.getAllPokemonList(limit, offset);
			return response;
		} catch (error) {
			const apiError = extractApiError(error, "Failed to fetch pokemons");
			return rejectWithValue(apiError);
		}
	}
);
export const fetchPokemonDetail = createAsyncThunk(
	"pokemon/getPokemonDetail",
	async (ids: string[], { rejectWithValue }) => {
		try {
			const pokemonDetails = await Promise.all(ids.map((id) => pokemonService.getPokemonDetail(id)));
			const pokemonSpecies = await Promise.all(
				pokemonDetails.map((detail) => pokemonService.getPokemonSpecies(String(detail.id)))
			);
			return {
				pokemonDetails,
				pokemonSpecies,
			};
		} catch (error) {
			const apiError = extractApiError(error, "Failed to get pokemon detail");
			return rejectWithValue(apiError);
		}
	}
);

const pokemonSlice = createSlice({
	name: "pokemon",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchPokemons.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchPokemons.fulfilled, (state, action) => {
				state.loading = false;
				state.pokemonList = action.payload as DataResponse;
				state.error = null;
			})
			.addCase(fetchPokemons.rejected, (state, action) => {
				state.loading = false;
				state.pokemonList = null;
				state.error = action.payload as string;
			})
			.addCase(fetchPokemonDetail.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchPokemonDetail.fulfilled, (state, action) => {
				state.loading = false;
				action.payload.pokemonDetails.forEach((detail, index) => {
					state.detailsById[String(detail.id)] = detail;
					state.speciesById[String(detail.id)] = action.payload.pokemonSpecies[index];
				});
				state.error = null;
			})
			.addCase(fetchPokemonDetail.rejected, (state, action) => {
				state.loading = false;
				state.detailsById = {};
				state.error = action.payload as string;
			});
	},
});

export default pokemonSlice.reducer;
