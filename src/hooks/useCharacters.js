import { useState, useEffect } from "react";
import axios from "axios";

export function useCharacters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const [p1, p2] = await Promise.all([
          axios.get("https://dragonball-api.com/api/characters?page=1&limit=20"),
          axios.get("https://dragonball-api.com/api/characters?page=2&limit=20"),
        ]);
        setCharacters([...p1.data.items, ...p2.data.items]);
      } catch (err) {
        setError("Error al cargar personajes");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return { characters, loading, error };
}