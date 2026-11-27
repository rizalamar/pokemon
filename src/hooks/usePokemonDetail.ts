import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/slices/hooks";
import { fetchPokemonDetail } from "../store/slices/pokemonSlice";
import { useParams } from "react-router-dom";

export const usePokemonDetail = () => {
	const { id } = useParams<{ id: string }>();
	const dispatch = useAppDispatch();
	const { detailsById, loading, error } = useAppSelector((state) => state.pokemon);

	useEffect(() => {
		if (id) dispatch(fetchPokemonDetail([id]));
	}, [dispatch, id]);

	return {
		id,
		detailsById,
		loading,
		error,
	};
};
