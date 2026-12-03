import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/slices/hooks";
import { fetchPokemonDetail } from "../store/slices/pokemonSlice";
import { useParams } from "react-router-dom";

export const usePokemonDetail = () => {
	const { id } = useParams<{ id: string }>();
	const dispatch = useAppDispatch();
	const { detailsById, speciesById, evolutionById, abilityById, loading, error } = useAppSelector(
		(state) => state.pokemon
	);

	const detail = id ? detailsById[id] : null;
	const species = id ? speciesById[id] : null;
	const evolutions = id ? evolutionById[id] : null;
	const ability = abilityById;

	const flavorTextEnglish = species?.flavor_text_entries
		.find((entry) => entry.language.name === "en")
		?.flavor_text.replace(/\f/g, " ");

	useEffect(() => {
		if (id && !detailsById[id]) dispatch(fetchPokemonDetail([id]));
	}, [dispatch, id, detailsById]);

	return {
		id,
		detail,
		species,
		evolutions,
		flavorTextEnglish,
		ability,
		loading,
		error,
	};
};
