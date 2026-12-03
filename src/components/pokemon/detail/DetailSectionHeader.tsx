import type { LucideIcon } from "lucide-react";

interface DetailSectionHeaderProps {
	icon: LucideIcon;
	title: string;
	iconSize?: number;
}

export default function DetailSectionHeader({ icon: Icon, title, iconSize = 25 }: DetailSectionHeaderProps) {
	return (
		<div className="flex items-center gap-3 pb-2 mb-4 border-b">
			<Icon size={iconSize} />
			<h2 className="text-xl font-bold tracking-wider">{title}</h2>
		</div>
	);
}
