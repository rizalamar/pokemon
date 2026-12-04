import { useNavigate } from "react-router-dom";
import { usePokemonDetail } from "../hooks/usePokemonDetail";
import { BarChart3, ChevronLeft, CircleFadingArrowUp, Sparkles } from "lucide-react";
import { HABITAT_META, TYPE_STYLES } from "../constants/pokemon";
import { getBgByPokemon, transformEvolutionChain } from "../utils/helper";
import PokemonTypeBadgeLarge from "../components/pokemon/PokemonTypeBadgeLarge";
import EvolutionBranch from "../components/pokemon/detail/EvolutionBranch";
import DetailSectionHeader from "../components/pokemon/detail/DetailSectionHeader";

export default function PokemonDetail() {
	const navigate = useNavigate();
	const { id, detail, species, evolutions, flavorTextEnglish, ability, loading, error } = usePokemonDetail();

	const primaryType = detail?.types[0]?.type.name.toLowerCase() || "normal";
	const themeColor = TYPE_STYLES[primaryType]?.bg || "#A8A77A";

	const habitatKey = species?.habitat.name;
	const habitatInfo = habitatKey ? HABITAT_META[habitatKey] : null;
	const HabitatIcon = habitatInfo?.icon;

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
						onClick={() => navigate(-1)}
						className="absolute flex items-center justify-center p-1 mb-6 font-semibold duration-300 bg-transparent rounded-full opacity-50 cursor-pointer top-4 left-5 hover:opacity-100 "
					>
						<ChevronLeft size={30} />
					</button>

					<div className="w-1/2">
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

						{flavorTextEnglish && (
							<div className="flex flex-wrap p-6">
								<p className="italic font-medium leading-relaxed text-[12px] text-center text-gray-700">
									"{flavorTextEnglish}"
								</p>
							</div>
						)}
					</div>

					<div className="w-1/2 p-4 space-y-4">
						<h1 className="font-extrabold text-center text-gray-800 capitalize text-7xl">{detail?.name}</h1>

						<div className="flex items-center justify-center gap-4 text-[10px] font-semibold text-gray-700">
							<div className="px-2 py-1.5 bg-gray-200 rounded-lg">
								<span>ID:#{String(detail?.id)}</span>
							</div>

							<div className="px-2 py-1.5 bg-gray-200 rounded-lg">
								<span className="whitespace-nowrap">
									{species?.genera.find((g) => g.language.name === "en")?.genus}
								</span>
							</div>
							<div className="flex items-center gap-2 px-2 py-1.5 bg-gray-200 rounded-lg">
								<span
									className="w-3 h-3 rounded-full"
									style={{ backgroundColor: species?.color.name }}
								></span>
								<span className="capitalize">{species?.color.name}</span>
							</div>
							<div className="px-2 py-1.5 bg-gray-200 rounded-lg flex items-center justify-center gap-1.5">
								{HabitatIcon && <HabitatIcon size={13} className="text-gray-600 shrink-0" />}
								<span className="capitalize">{species?.habitat.name}</span>
							</div>
						</div>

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
					<DetailSectionHeader icon={BarChart3} title={"Base Stats"} />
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
					<DetailSectionHeader icon={Sparkles} title={"Abilities"} />
					<div className="flex flex-wrap gap-3">
						{detail?.abilities.map((a) => {
							const abilityDetail = ability ? ability[a.ability.url] : null;
							const description =
								abilityDetail?.effect_entries.find((entry) => entry.language.name === "en")?.effect ||
								"No description available";

							return (
								<div
									key={a.ability.name}
									className={`px-4 py-2 rounded-lg border flex flex-col cursor-help group ${
										a.is_hidden
											? "bg-purple-50 border-purple-200 text-purple-700"
											: "bg-green-100 border-green-200 text-green-700"
									} hover:shadow-md transition-all duration-300`}
								>
									<div className="text-base font-semibold">
										<span className="capitalize">{a.ability.name.replace("-", " ")}</span>
										{a.is_hidden && (
											<span className="ml-2 text-xs italic opacity-70">(Hidden)</span>
										)}
									</div>

									<div
										className={`mt-1 text-xs font-medium ${
											a.is_hidden ? "text-purple-700" : "text-green-700"
										}`}
									>
										<p>{description}</p>
									</div>
								</div>
							);
						})}
					</div>
				</div>

				<div className="mt-10">
					<DetailSectionHeader icon={CircleFadingArrowUp} title={"Evolution Growth"} />

					{evolutions && (
						<div className="flex p-4">
							<EvolutionBranch node={transformEvolutionChain(evolutions.chain)} />
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
