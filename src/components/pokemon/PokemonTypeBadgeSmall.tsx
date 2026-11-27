import { TYPE_STYLES } from "../../constants/pokemonTypes";

interface PokemonTypeBadgeSmallProps {
	type: string;
}

export default function PokemonTypeBadgeSmall({ type }: PokemonTypeBadgeSmallProps) {
	const style = TYPE_STYLES[type.toLowerCase()];
	const Icon = style.icon;

	return (
		<span
			style={{ backgroundColor: style.bg }}
			className="inline-flex items-center h-8 px-2 text-xs font-semibold text-white capitalize transition-all duration-500 rounded-lg cursor-pointer group"
		>
			<Icon className="w-4 h-4 shrink-0" />
			<span className="max-w-0 overflow-hidden opacity-0 group-hover:max-w-25 group-hover:opacity-100 group-hover:ml-1.5 transition-all duration-500 whitespace-nowrap">
				{type}
			</span>
		</span>
	);
}
