import {
	Bug,
	Circle,
	Droplet,
	Eye,
	Feather,
	Flame,
	Gem,
	Ghost,
	Leaf,
	Moon,
	Mountain,
	Shield,
	Skull,
	Snowflake,
	Sparkles,
	Swords,
	Wand2,
	Zap,
	type LucideIcon,
} from "lucide-react";

interface PokemonTypeConfig {
	bg: string;
	text: string;
	border: string;
	icon: LucideIcon;
}

export const TYPE_STYLES: Record<string, PokemonTypeConfig> = {
	normal: { bg: "#A8A77A", text: "#FFFFFF", border: "#8A895E", icon: Circle },
	fire: { bg: "#EE8130", text: "#FFFFFF", border: "#C9661C", icon: Flame },
	water: { bg: "#6390F0", text: "#FFFFFF", border: "#3E6ED4", icon: Droplet },
	electric: { bg: "#F7D02C", text: "#1E293B", border: "#D4AF13", icon: Zap },
	grass: { bg: "#7AC74C", text: "#1E293B", border: "#5BA330", icon: Leaf },
	ice: { bg: "#96D9D6", text: "#1E293B", border: "#6EB8B5", icon: Snowflake },
	fighting: { bg: "#C22E28", text: "#FFFFFF", border: "#9B201B", icon: Swords },
	poison: { bg: "#A33EA1", text: "#FFFFFF", border: "#7E2B7C", icon: Skull },
	ground: { bg: "#E2BF65", text: "#1E293B", border: "#C29E44", icon: Mountain },
	flying: { bg: "#A98FF3", text: "#1E293B", border: "#8769D9", icon: Feather },
	psychic: { bg: "#F95587", text: "#FFFFFF", border: "#D63667", icon: Eye },
	bug: { bg: "#A6B91A", text: "#1E293B", border: "#849410", icon: Bug },
	rock: { bg: "#B6A136", text: "#FFFFFF", border: "#917F24", icon: Gem },
	ghost: { bg: "#735797", text: "#FFFFFF", border: "#563E75", icon: Ghost },
	dragon: { bg: "#6F35FC", text: "#FFFFFF", border: "#521CD9", icon: Sparkles },
	dark: { bg: "#705746", text: "#FFFFFF", border: "#523E31", icon: Moon },
	steel: { bg: "#B7B7CE", text: "#1E293B", border: "#9292AC", icon: Shield },
	fairy: { bg: "#D685AD", text: "#1E293B", border: "#B5628B", icon: Wand2 },
};
