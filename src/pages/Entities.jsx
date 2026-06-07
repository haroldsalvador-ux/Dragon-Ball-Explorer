import { useState } from "react";
import { useCharacters } from "../hooks/useCharacters";
import CharacterCard from "../components/CharacterCard";
import Loader from "../components/Loader";
import { Button } from "@/components/ui/button";

const RACES = ["Todos", "Saiyan", "Human", "Namekian", "Android", "Majin", "Frieza Race", "God"];

export default function Entities() {
  const { characters, loading, error } = useCharacters();
  const [selectedRace, setSelectedRace] = useState("Todos");

  const filtered = selectedRace === "Todos"
    ? characters
    : characters.filter((c) => c.race === selectedRace);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-5xl text-orange-400 font-black mb-2 tracking-widest">
        📜 TODOS LOS PERSONAJES
      </h1>
      <p className="text-zinc-400 mb-6">
        {!loading && `${filtered.length} personajes encontrados`}
      </p>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2 mb-8">
        {RACES.map((race) => (
          <Button
            key={race}
            onClick={() => setSelectedRace(race)}
            className={`cursor-pointer transition-all font-semibold ${
              selectedRace === race
                ? "bg-orange-500 hover:bg-orange-600 text-white"
                : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
            }`}
          >
            {race}
          </Button>
        ))}
      </div>

      {loading && <Loader />}
      {error && <p className="text-red-400">{error}</p>}

      {!loading && !error && filtered.length === 0 && (
        <p className="text-zinc-500 text-center py-20 text-xl">
          No hay personajes de esta raza 😅
        </p>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((char) => (
            <CharacterCard key={char.id} character={char} />
          ))}
        </div>
      )}
    </div>
  );
}