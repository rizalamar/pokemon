import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { DataResponse, PokemonDetail } from "../../types/pokemon.types";
import { pokemonService } from "../../service/pokemon";

interface FetchParams {
	limit: number;
	offset: number;
}

interface PokemonState {
	pokemonList: DataResponse | null;
	detailsById: Record<string, PokemonDetail>;
	loading: boolean;
	error: string | null;
}

const initialState: PokemonState = {
	pokemonList: null,
	detailsById: {},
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
			console.error(error);
			return rejectWithValue("An unknown error occured");
		}
	}
);
export const fetchPokemonDetail = createAsyncThunk(
	"pokemon/getPokemonDetail",
	async (ids: string[], { rejectWithValue }) => {
		try {
			const response = await Promise.all(ids.map((id) => pokemonService.getPokemonDetail(id)));
			return response;
		} catch (error) {
			console.log("🚀 ~ erro reduxr:", error);
			return rejectWithValue("Failed to get pokemon detail");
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
				console.log("SLICE: fetchPokemonDetail.pending triggered.");
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchPokemonDetail.fulfilled, (state, action) => {
				state.loading = false;
				action.payload.forEach((detail) => {
					state.detailsById[String(detail.id)] = detail;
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
