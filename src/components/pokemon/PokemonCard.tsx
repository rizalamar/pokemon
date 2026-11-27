import { useNavigate } from "react-router-dom";
import type { PokemonDetail, PokemonList } from "../../types/pokemon.types";
import { extractSingleId, getSpriteUrl } from "../../utils/helper";
import PokemonTypeBadgeSmall from "./PokemonTypeBadgeSmall";

interface PokemonCardProps {
	pokemonList: PokemonList;
	pokemonDetail: PokemonDetail | null;
}

export default function PokemonCard({ pokemonList, pokemonDetail }: PokemonCardProps) {
	const navigate = useNavigate();
	const id = pokemonDetail?.id ? String(pokemonDetail.id) : extractSingleId(pokemonList.url);
	const sprite = id ? getSpriteUrl(id) : null;
	return (
		<div
			key={pokemonList.name}
			onClick={() => navigate(`/pokemon/${id}`)}
			className="relative p-4 capitalize transition-all duration-300 bg-white border border-gray-100 shadow-sm rounded-xl hover:shadow-lg hover:border-indigo-100"
		>
			{sprite && (
				<img
					src={sprite}
					alt={pokemonList.name}
					className="object-contain mx-auto mb-2 w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40"
				/>
			)}

			<span className="absolute font-mono text-xs font-bold text-gray-500 top-3 right-4">
				#{id?.padStart(3, "0")}
			</span>

			<h1 className="text-2xl font-semibold text-center text-gray-700 hover:text-indigo-600">
				{pokemonList.name}
			</h1>
			<div className="flex flex-wrap justify-center gap-2 mt-3">
				{pokemonDetail?.types.map((t) => (
					<PokemonTypeBadgeSmall key={t.type.name} type={t.type.name} />
				))}
			</div>
		</div>
	);
}
