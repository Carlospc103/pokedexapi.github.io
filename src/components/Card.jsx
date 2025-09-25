import { useFetch } from "../useFetch";
import Avatar from "./Avatar";
import Informacion from "./Informacion";

function Card({ pokemonUrl }) {
  /*Ahora consumimos la url  con la funcion useFetch para tener toda la informacion de cada pokemon*/
  const { data: pokemon, loading } = useFetch(pokemonUrl);
  if (loading) return false;

  return (
    <div className="w-80 h-80 flex flex-col justify-center items-center shadow-2xl/50 rounded-2xl bg-gray-900 p-4 box-border">
      <Avatar pokemon={pokemon} />
      <Informacion pokemon={pokemon} />
    </div>
  );
}

export default Card;
