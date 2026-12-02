import { useNavigate } from "react-router-dom";
import { usePokemonDetail } from "../hooks/usePokemonDetail";
import { ChevronLeft, CircleFadingArrowUp, MoveRight } from "lucide-react";
import { TYPE_STYLES } from "../constants/pokemonTypes";
import { flattenEvolution, getBgByPokemon, getSpriteUrl } from "../utils/helper";
import PokemonTypeBadgeLarge from "../components/pokemon/PokemonTypeBadgeLarge";

export default function PokemonDetail() {
	const navigate = useNavigate();
	const { id, detail, species, evolutions, loading, error } = usePokemonDetail();

	const primaryType = detail?.types[0]?.type.name.toLowerCase() || "normal";
	const themeColor = TYPE_STYLES[primaryType]?.bg || "#A8A77A";

	const evolutionList = evolutions ? flattenEvolution(evolutions.chain) : [];
	console.log("🚀 ~ PokemonDetail ~ evolutionList:", evolutionList);

	if (loading) return <div>Loading...</div>;
	if (!id) return <div>{error}</div>;

	return (
		<div
			className="min-h-screen p-4 transition-colors duration-500 md:p-8"
			style={{ background: detail ? getBgByPokemon(detail.types) : "#fffff" }}
		>
			<div className="max-w-4xl mx-auto">
				<div className="relative flex items-center justify-around gap-4 p-8 shadow bg-white/20 rounded-xl">
					<button
						onClick={() => navigate("/")}
						className="absolute top-4 left-5 flex items-center justify-center p-1 mb-6 font-semibold duration-300 bg-transparent rounded-full opacity-50 cursor-pointer hover:opacity-100 "
					>
						<ChevronLeft size={30} />
					</button>

					<div className="">
						<img
							src={detail?.sprites.other["official-artwork"].front_default}
							alt={detail?.name}
							className="mx-auto w-80 h-80 drop-shadow-2xl"
						/>
						<div className="flex justify-center gap-3 mt-4">
							{detail?.types.map((t) => (
								<PokemonTypeBadgeLarge key={t.type.name} type={t.type.name} />
							))}
						</div>
					</div>

					<div className="space-y-4">
						<h1 className="font-extrabold text-center text-gray-800 capitalize text-7xl">{detail?.name}</h1>

						<div className="flex justify-center gap-6">
							<div className="text-center">
								<p className="text-[10px] tracking-widest uppercase font-bold text-gray-500">Weight</p>
								<p className="text-xl font-extrabold">{detail ? detail?.weight / 10 : null}kg</p>
							</div>
							<div className="text-center">
								<p className="text-[10px] tracking-widest uppercase font-bold text-gray-500">Height</p>
								<p className="text-xl font-extrabold">{detail ? detail?.height / 10 : null}m</p>
							</div>
							<div className="text-center">
								<p className="text-[10px] tracking-widest uppercase font-bold text-gray-500">
									Catch Rate
								</p>
								<p className="text-xl font-extrabold">{species?.capture_rate}</p>
							</div>
							<div className="text-center">
								<p className="text-[10px] tracking-widest uppercase font-bold text-gray-500">Exp</p>
								<p className="text-xl font-extrabold">{detail?.base_experience}</p>
							</div>
						</div>
					</div>
				</div>

				<div className="mt-10">
					<h2 className="pb-2 mb-6 text-2xl font-bold text-gray-800 border-b-2">Base Stats</h2>
					<div className="space-y-4">
						{detail?.stats.map((s) => (
							<div key={s.stat.name} className="w-1/2">
								<div className="flex justify-between">
									<span className="mb-2 font-bold text-gray-600 capitalize truncate">
										{s.stat.name.replace("-", " ")}
									</span>

									<span className="font-bold text-gray-800">{s.base_stat}</span>
								</div>

								<div className="flex-1 h-3 overflow-hidden bg-gray-300 rounded-full">
									<div
										className="h-full transition-all duration-100 ease-out rounded-full"
										style={{
											width: `${Math.min((s.base_stat / 255) * 100, 100)}%`,
											background: themeColor,
										}}
									/>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="mt-10">
					<h2 className="pb-2 mb-6 text-2xl font-bold text-gray-800 border-b">Abilities</h2>
					<div className="flex flex-wrap gap-3">
						{detail?.abilities.map((a) => (
							<div
								key={a.ability.name}
								className={`px-4 py-2 rounded-full text-sm font-semibold border ${
									a.is_hidden
										? "bg-purple-50 border-purple-200 text-purple-700"
										: "bg-gray-100 border-gray-200 text-gray-700"
								}`}
							>
								{a.ability.name.replace("-", " ")}{" "}
								{a.is_hidden && <span className="ml-2 text-xs italic opacity-70">(Hidden)</span>}
							</div>
						))}
					</div>
				</div>
				<div className="mt-10">
					<div className="flex items-center gap-3 border-b pb-2">
						<CircleFadingArrowUp size={25} />
						<h2 className="text-xl font-bold tracking-wider">Evolution Growth</h2>
					</div>
					<div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-5">
						{evolutionList.map((evo, index) => {
							const isCurrent = String(evo.id) === id;
							const formattedId = `#${String(evo.id).padStart(3, "0")}`;

							return (
								<div key={evo.id} className="flex items-center gap-3 sm:gap-4">
									<div
										className={`flex flex-col items-center w-40 sm:w-48 p-3 rounded-xl border transition-all duration-200 ${
											isCurrent ? "border-amber-400 shadow-sm" : "bg-white/80 border-slate-200"
										}`}
									>
										<span className="text-[11px] font-mono text-slate-400 self-start">
											{formattedId}
										</span>

										<div className="w-36 h-36 flex items-center justify-center my-1">
											<img
												src={getSpriteUrl(evo.id) || ""}
												alt={evo.name}
												loading="lazy"
												className="w-full h-full object-contain"
											/>
										</div>

										<p className="text-sm font-semibold text-slate-800 capitalize truncate w-full text-center">
											{evo.name}
										</p>

										{isCurrent && (
											<span className="mt-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
												Active
											</span>
										)}
									</div>

									{index < evolutionList.length - 1 && (
										<span
											aria-hidden="true"
											className="text-slate-400 text-lg font-bold select-none"
										>
											<MoveRight size={25} />
										</span>
									)}
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
}
