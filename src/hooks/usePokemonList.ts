import { useSearchParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/slices/hooks";
import { useEffect } from "react";
import { fetchPokemonBasicDetails, fetchPokemons } from "../store/slices/pokemonSlice";
import { extractPokemonIds } from "../utils/helper";

export const usePokemonList = () => {
	const dispatch = useAppDispatch();
	const { pokemonList, basicDetailsById, loading, error } = useAppSelector((state) => state.pokemon);

	const [searchParams, setSearchParams] = useSearchParams();
	const offset = Number(searchParams.get("offset")) || 0;
	const limit = Number(searchParams.get("limit")) || 28;
	const totalPokemons = pokemonList?.count || 0;
	const totalPages = Math.ceil(totalPokemons / limit);
	const currentPage = Number(searchParams.get("page") || 1);

	const handlePageChange = (newOffset: number) => {
		if (newOffset === 0) {
			setSearchParams({});
		} else {
			const newPage = Math.floor(newOffset / limit) + 1;

			setSearchParams({
				page: newPage.toString(),
				limit: limit.toString(),
				offset: newOffset.toString(),
			});
		}
	};

	useEffect(() => {
		window.scrollTo({
			behavior: "instant",
			top: 0,
		});
	});

	useEffect(() => {
		dispatch(
			fetchPokemons({
				limit,
				offset,
			})
		);
	}, [dispatch, limit, offset]);

	useEffect(() => {
		if (pokemonList?.results) {
			const urls = pokemonList.results.map((p) => p.url);
			const ids = extractPokemonIds(urls);
			dispatch(fetchPokemonBasicDetails(ids));
		}
	}, [dispatch, pokemonList]);

	return {
		pokemonList,
		basicDetailsById,
		loading,
		error,
		limit,
		offset,
		totalPages,
		currentPage,
		handlePageChange,
	};
};
