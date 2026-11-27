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
