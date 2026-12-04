export interface NamedAPIResource {
	name: string;
	url: string;
}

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
	type: NamedAPIResource;
}

export interface PokemonStat {
	base_stat: number;
	stat: NamedAPIResource;
}

export interface PokemonAbility {
	ability: NamedAPIResource;
	is_hidden: boolean;
	slot: number;
}

export interface AbilityDetail {
	name: string;
	effect_entries: {
		effect: string;
		language: { name: string };
		short_effect: string;
	}[];
}

export interface EvolutionChain {
	chain: ChainLink;
}

export interface ChainLink {
	species: NamedAPIResource;
	evolves_to: ChainLink[];
}

export interface PokemonSpecies {
	base_happiness: number;
	capture_rate: number;
	color: { name: string };
	habitat: NamedAPIResource;
	genera: {
		genus: string;
		language: { name: string };
	}[];
	flavor_text_entries: { flavor_text: string; language: { name: string } }[];
	evolution_chain: { url: string };
}

export interface EvolutionNode {
	id: string;
	name: string;
	evolves_to: EvolutionNode[];
}

export interface PokemonDetail {
	id: number;
	name: string;
	base_experience: number;
	height: number;
	weight: number;
	sprites: PokemonSprites;
	types: PokemonTypes[];
	stats: PokemonStat[];
	abilities: PokemonAbility[];
	species: NamedAPIResource;
}

export interface DataResponse {
	count: number;
	next: string | null;
	previous: string | null;
	results: PokemonList[];
}
