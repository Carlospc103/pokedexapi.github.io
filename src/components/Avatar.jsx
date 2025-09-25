function Avatar({ pokemon }) {
  return (
    <div className="text-center">
      <img
        className="w-28"
        src={pokemon.sprites.other.dream_world.front_default}
      />
    </div>
  );
}

export default Avatar;
