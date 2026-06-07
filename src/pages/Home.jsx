import { useCharacters } from "../hooks/useCharacters";
import CharacterCard from "../components/CharacterCard";
import Loader from "../components/Loader";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Home() {
  const { characters, loading, error } = useCharacters();

  return (
    <div>
      <section className="relative overflow-hidden py-20 px-6 text-center">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #f97316 0%, transparent 70%)" }} />
        <h1 className="text-7xl font-black text-orange-400 mb-4 drop-shadow-2xl tracking-widest">
          🐉 DRAGON BALL EXPLORER
        </h1>
        <p className="text-zinc-400 text-xl max-w-2xl mx-auto mb-8">
          Explora el universo Dragon Ball: personajes, razas, poderes y afiliaciones en tiempo real.
        </p>
        <Link to="/entities">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 text-lg cursor-pointer">
            Ver todos los personajes →
          </Button>
        </Link>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-12">
        <h2 className="text-3xl text-white mb-6 font-bold">⭐ Personajes Destacados</h2>
        {loading && <Loader />}
        {error && <p className="text-red-400">{error}</p>}
        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {characters.slice(0, 10).map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}