import { useFetch } from "../useFetch";
import Card from "./Card";
import Buscador from "./Buscador";
import { useState } from "react";
import logo from "../img/logo.png";

function Pokedex() {
  /*Consumimos la API con la funcion useFetch*/
  const [searchTerm, setSearchTerm] = useState("");

  const searchedword = searchTerm.toLowerCase();

  const { data: allPokemon, loading } = useFetch(
    "https://pokeapi.co/api/v2/pokemon?limit=201"
  );

  //Si aun no se carga toda la API loading es true y se muestra :
  if (loading) return <p>Cargando...</p>;

  const filterPokemon = allPokemon.results.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchedword)
  );

  //Estados para poder buscar los Pokemones

  return (
    <div className="bg-gray-800">
      <div className="flex flex-col items-center justify-center">
        <img className="max-w-96" src={logo} alt="Logo de la pokedex" />
        <p className="text-white text-lg md:text-xl my-3 text-center w-3/4">
          Bienvenido a mi Pokedex interactiva. Aquí puedes explorar más de 100
          Pokémon, buscar por nombre y descubrir sus tipos.
        </p>
      </div>

      <Buscador searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <section className="flex flex-wrap mx-auto gap-5 max-w-5xl justify-center">
        {/*Recorremos con un map para mostrar todas las Cards*/}

        {filterPokemon.map((pokemon, index) => {
          return <Card pokemonUrl={pokemon.url} key={index} />;
        })}
      </section>
    </div>
  );
}

export default Pokedex;
