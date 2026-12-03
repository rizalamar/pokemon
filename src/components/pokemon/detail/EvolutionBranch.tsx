import { MoveRight } from "lucide-react";
import type { EvolutionNode } from "../../../types/pokemon.types";
import { getSpriteUrl } from "../../../utils/helper";
import { useNavigate } from "react-router-dom";

export default function EvolutionBranch({ node }: { node: EvolutionNode }) {
	const navigate = useNavigate();
	const formattedId = node.id.padStart(3, "0");

	return (
		<div className="flex items-center gap-3">
			<button
				type="button"
				onClick={() => navigate(`/pokemon/${node.id}`)}
				className="flex flex-col items-center p-3 transition-transform duration-300 group rounded-xl hover:bg-white/50 hover:-translate-y-1 shrink-0"
			>
				<span className="font-mono text-xs font-bold text-gray-400 group-hover:text-gray-500">
					#{formattedId}
				</span>
				<div className="relative w-24 h-24 mb-2">
					<img
						src={getSpriteUrl(node.id) || ""}
						alt={node.name}
						loading="lazy"
						className="object-contain w-full h-full drop-shadow-md"
					/>
				</div>
				<p className="text-sm font-bold tracking-wide text-center text-gray-700 uppercase">{node.name}</p>
			</button>

			{node.evolves_to.length > 0 && (
				<div className="flex items-center gap-3">
					<div className="text-gray-300 shrink-0">
						<MoveRight size={24} strokeWidth={3} />
					</div>

					<div className="flex flex-col gap-3">
						{node.evolves_to.map((child) => (
							<EvolutionBranch key={child.id} node={child} />
						))}
					</div>
				</div>
			)}
		</div>
	);
}
