interface PaginationProps {
	offset: number;
	limit: number;
	currentPage: number;
	totalPages: number;
	onPageChange: (newOffset: number) => void;
}

export default function Pagination({ offset, limit, onPageChange, currentPage, totalPages }: PaginationProps) {
	const disabled = offset === 0;
	return (
		<div className="flex gap-4 mt-8 justify-center">
			<button
				disabled={disabled}
				onClick={() => onPageChange(offset - limit)}
				className={`px-3 py-1 rounded tracking-wider capitalize text-xs font-bold ${
					disabled ? "bg-gray-300 text-gray-700" : "bg-indigo-600 text-white"
				}`}
			>
				Previous
			</button>
			<p className="text-gray-900 px-3 py-2 font-extrabold text-xs tracking-wider">
				{currentPage} of {totalPages}
			</p>
			<button
				onClick={() => onPageChange(offset + limit)}
				className="bg-indigo-600 text-white px-3 py-1 rounded tracking-wider capitalize text-xs font-bold"
			>
				Next
			</button>
		</div>
	);
}
