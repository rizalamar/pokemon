import { TYPE_STYLES } from "../../constants/pokemonTypes";

interface PokemonTypeBadgeLargeProps {
	type: string;
}

export default function PokemonTypeBadgeLarge({ type }: PokemonTypeBadgeLargeProps) {
	const style = TYPE_STYLES[type.toLowerCase()];
	const Icon = style.icon;

	return (
		<div
			className="flex items-center gap-2 px-5 py-2 text-xs font-semibold transition-transform rounded-full shadow-sm hover:scale-105"
			style={{ background: style.bg }}
		>
			<Icon size={20} className="text-white" />
			<span className="text-sm font-semibold text-white capitalize">{type}</span>
		</div>
	);
}
