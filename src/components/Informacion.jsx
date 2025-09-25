function Informacion({ pokemon }) {
  let numeroConCeros =
    pokemon.id.toString().length === 1 ? "0" + pokemon.id : pokemon.id;

  let pokemonTypes = pokemon.types;
  const allTypes = {
    normal: "bg-gray-400",
    fighting: "bg-red-700",
    flying: "bg-blue-300",
    poison: "bg-purple-600",
    ground: "bg-yellow-600",
    rock: "bg-gray-700",
    bug: "bg-green-500",
    ghost: "bg-indigo-800",
    steel: "bg-gray-500",
    fire: "bg-red-500",
    water: "bg-blue-500",
    grass: "bg-green-400",
    electric: "bg-yellow-400",
    psychic: "bg-pink-500",
    ice: "bg-cyan-200",
    dragon: "bg-indigo-500",
    dark: "bg-gray-900",
    fairy: "bg-pink-300",
  };

  return (
    <div>
      <p className="text-center text-sm font-bold text-white">
        {numeroConCeros}
      </p>
      <h2 className="text-lg text-center font-bold text-white">
        {pokemon.name}
      </h2>
      <div className="flex justify-center items-center gap-7 flex-wrap">
        {pokemonTypes.map((t) => (
          <div
            className={`rounded px-3 py-2 text-sm font-medium text-white 
				 ${allTypes[t.type.name]}`}
            key={t.type.name}
          >
            {t.type.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Informacion;
