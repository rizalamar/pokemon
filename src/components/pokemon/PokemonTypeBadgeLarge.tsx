import { TYPE_STYLES } from "../../constants/pokemonTypes";

interface PokemonTypeBadgeLargeProps {
	type: string;
}

export default function PokemonTypeBadgeLarge({ type }: PokemonTypeBadgeLargeProps) {
	const style = TYPE_STYLES[type.toLowerCase()];
	const Icon = style.icon;

	return (
		<div
			className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold shadow-sm border transition-transform hover:scale-105"
			style={{ background: style.bg, color: style.text, borderColor: style.border }}
		>
			<Icon size={14} />
			<span>{type}</span>
		</div>
	);
}
