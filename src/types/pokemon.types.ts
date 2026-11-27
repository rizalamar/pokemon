export interface PokemonList {
	name: string;
	url: string;
}

export interface PokemonSprites {
	other: {
		"official-artwork": {
			front_default: string;
		};
	};
}

export interface PokemonTypes {
	slot: number;
	type: {
		name: string;
		url: string;
	};
}

export interface PokemonDetail {
	id: number;
	name: string;
	height: number;
	weight: number;
	sprites: PokemonSprites;
	types: PokemonTypes[];
}

export interface DataResponse {
	count: number;
	next: string | null;
	previous: string | null;
	results: PokemonList[];
}
