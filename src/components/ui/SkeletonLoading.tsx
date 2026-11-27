export default function SkeletonLoading() {
	return (
		<div className="p-4 bg-white border border-gray-100 shadow-sm rounded-xl animate-pulse">
			<div className="w-full h-32 mb-4 bg-gray-200 rounded-lg"></div>
			<div className="w-3/4 h-6 mx-auto mb-3 bg-gray-200 rounded"></div>
			<div className="flex justify-center gap-2">
				<div className="w-12 h-4 bg-gray-200"></div>
				<div className="w-12 h-4 bg-gray-200"></div>
			</div>
		</div>
	);
}
