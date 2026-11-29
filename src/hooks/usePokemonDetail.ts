import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/slices/hooks";
import { fetchPokemonDetail } from "../store/slices/pokemonSlice";
import { useParams } from "react-router-dom";

export const usePokemonDetail = () => {
	const { id } = useParams<{ id: string }>();
	const dispatch = useAppDispatch();
	const { detailsById, speciesById, loading, error } = useAppSelector((state) => state.pokemon);

	const detail = id ? detailsById[id] : undefined;
	const species = id ? speciesById[id] : undefined;

	useEffect(() => {
		if (id && !detailsById[id]) dispatch(fetchPokemonDetail([id]));
	}, [dispatch, id, detailsById]);

	return {
		id,
		detail,
		species,
		loading,
		error,
	};
};
