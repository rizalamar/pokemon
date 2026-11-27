import PokemonList from "../components/pokemon/PokemonList";

export default function Home() {
	return (
		<div className="min-h-screen p-6 bg-gray-50 md:p-12">
			<div className="max-w-5xl mx-auto">
				<PokemonList />
			</div>
		</div>
	);
}
