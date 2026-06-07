import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const raceColor = {
  Saiyan: "bg-orange-500",
  Human: "bg-blue-500",
  Namekian: "bg-green-600",
  Android: "bg-purple-500",
  Majin: "bg-pink-500",
};

export default function CharacterCard({ character }) {
  const { id, name, image, ki, maxKi, race, affiliation } = character;
  const navigate = useNavigate();

  return (
    <Card
      onClick={() => navigate(`/character/${id}`)}
      className="bg-zinc-900 border border-zinc-700 hover:border-orange-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer overflow-hidden"
    >
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-52 object-cover object-top"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
        <p className="absolute bottom-2 left-3 text-white font-black text-lg drop-shadow-lg">
          {name}
        </p>
      </div>
      <CardContent className="pt-3 pb-4 px-3 flex flex-col gap-2">
        <Badge className={`w-fit text-white text-xs ${raceColor[race] ?? "bg-zinc-600"}`}>
          {race ?? "Unknown"}
        </Badge>
        <div className="text-xs text-zinc-400 space-y-1">
          <p>⚡ Ki: <span className="text-orange-300 font-semibold">{ki}</span></p>
          <p>🔥 Max Ki: <span className="text-yellow-300 font-semibold">{maxKi}</span></p>
          {affiliation && <p>🏯 <span className="text-zinc-300">{affiliation}</span></p>}
        </div>
      </CardContent>
    </Card>
  );
}