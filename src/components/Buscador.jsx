const Buscador = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <label htmlFor="buscador" className="text-xl my-3 text-white">
        Buscar Pokémon por Nombre
      </label>
      <input
        id="buscador"
        placeholder="Buscar..."
        type="text"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          console.log(searchTerm);
        }}
        className="w-4/5 bg-gray-900 text-lg rounded-xl px-4 py-3 mb-5 shadow-md text-white"
      />
    </div>
  );
};
export default Buscador;
