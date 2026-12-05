import Pagination from "../ui/Pagination";
import PokemonCard from "./PokemonCard";
import { extractSingleId } from "../../utils/helper";
import { usePokemonList } from "../../hooks/usePokemonList";
import SkeletonLoading from "../ui/SkeletonLoading";

export default function PokemonList() {
	const { pokemonList, basicDetailsById, loading, error, limit, offset, totalPages, currentPage, handlePageChange } =
		usePokemonList();

	// const forceLoading = true;
	// const forceError = true;

	if (error) {
		return (
			<div className="text-center py-20 text-red-500 font-bold">
				<p>Error: {error}</p>
				<button
					onClick={() => window.location.reload()}
					className="mt-4 bg-red-100 px-4 py-2 rounded-lg hover:bg-red-200"
				>
					Try Again
				</button>
			</div>
		);
	}

	return (
		<div className="space-y-8">
			<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
				{loading && !pokemonList
					? Array.from({ length: 25 }).map((_, i) => <SkeletonLoading key={i} />)
					: pokemonList?.results.map((pokemon) => {
							const id = extractSingleId(pokemon.url);
							const detail = id ? basicDetailsById[id] : null;
							return <PokemonCard key={pokemon.name} pokemonList={pokemon} pokemonDetail={detail} />;
					  })}
			</div>

			<Pagination
				offset={offset}
				limit={limit}
				onPageChange={handlePageChange}
				currentPage={currentPage}
				totalPages={totalPages}
			/>
		</div>
	);
}
