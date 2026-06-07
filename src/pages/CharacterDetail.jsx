import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const raceColor = {
  Saiyan: "bg-orange-500",
  Human: "bg-blue-500",
  Namekian: "bg-green-600",
  Android: "bg-purple-500",
  Majin: "bg-pink-500",
};

export default function CharacterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://dragonball-api.com/api/characters/${id}`)
      .then((res) => setCharacter(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-12 flex gap-8">
        <Skeleton className="w-64 h-80 rounded-xl bg-zinc-800" />
        <div className="flex flex-col gap-4 flex-1">
          <Skeleton className="h-10 w-3/4 bg-zinc-800" />
          <Skeleton className="h-4 w-1/2 bg-zinc-800" />
          <Skeleton className="h-4 w-2/3 bg-zinc-800" />
          <Skeleton className="h-4 w-1/3 bg-zinc-800" />
        </div>
      </div>
    );
  }

  if (!character) return <p className="text-center text-red-400 py-20">Personaje no encontrado</p>;

  const {
    name, image, race, ki, maxKi, affiliation,
    description, gender, originPlanet, transformations,
  } = character;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Button
        onClick={() => navigate(-1)}
        className="mb-8 bg-zinc-800 hover:bg-zinc-700 text-white cursor-pointer"
      >
        ← Volver
      </Button>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Imagen */}
        <div className="flex-shrink-0">
          <img
            src={image}
            alt={name}
            className="w-64 h-80 object-cover object-top rounded-2xl border-2 border-orange-500 shadow-xl shadow-orange-500/20"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4">
          <h1 className="text-5xl font-black text-orange-400 tracking-wide">{name}</h1>

          <div className="flex gap-2 flex-wrap">
            <Badge className={`text-white ${raceColor[race] ?? "bg-zinc-600"}`}>{race}</Badge>
            {gender && <Badge className="bg-zinc-700 text-white">{gender}</Badge>}
            {affiliation && <Badge className="bg-zinc-700 text-white">{affiliation}</Badge>}
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-zinc-900 rounded-xl p-3 border border-zinc-700">
              <p className="text-zinc-500 text-xs mb-1">⚡ Ki Base</p>
              <p className="text-orange-300 font-bold">{ki}</p>
            </div>
            <div className="bg-zinc-900 rounded-xl p-3 border border-zinc-700">
              <p className="text-zinc-500 text-xs mb-1">🔥 Ki Máximo</p>
              <p className="text-yellow-300 font-bold">{maxKi}</p>
            </div>
            {originPlanet && (
              <div className="bg-zinc-900 rounded-xl p-3 border border-zinc-700 col-span-2">
                <p className="text-zinc-500 text-xs mb-1">🌍 Planeta de Origen</p>
                <p className="text-white font-semibold">{originPlanet.name}</p>
              </div>
            )}
          </div>

          {description && (
            <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-700">
              <p className="text-zinc-500 text-xs mb-2">📖 Descripción</p>
              <p className="text-zinc-300 text-sm leading-relaxed">{description}</p>
            </div>
          )}

          {transformations && transformations.length > 0 && (
            <div>
              <p className="text-zinc-500 text-xs mb-2">✨ Transformaciones</p>
              <div className="flex flex-wrap gap-2">
                {transformations.map((t) => (
                  <Badge key={t.id} className="bg-yellow-600 text-white">{t.name}</Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}