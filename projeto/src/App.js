import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PokemonCard from "./components/PokemonCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  // estado que guarda todos os pokémons carregados
  const [pokemons, setPokemons] = useState([]);

  // estado para armazenar o texto da barra de pesquisa
  const [search, setSearch] = useState("");

  // efeito que roda apenas 1 vez quando o app inicia
  useEffect(() => {
    async function fetchPokemons() {
      try {
        // busco a lista de todos os pokémons (limite 1302 para pegar todos)
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1302");
        const data = await response.json();
  
        // cada pokemon da lista tem um "url" com os detalhes
        // aqui eu faço um Promise.all para buscar todos os detalhes
        const results = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return res.json();
          })
        );
  
        // guardo os pokémons no estado
        setPokemons(results);
      } catch (error) {
        console.error("Erro ao buscar pokémons:", error);
      }
    }
  
    fetchPokemons();
  }, []);
  
  // filtro que mostra só os pokémons que batem com a busca
  // aqui deixei funcionando tanto por nome quanto por id
  const filtered = pokemons.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toString() === search
  );

  return (
    <>
      {/* Cabeçalho fixo da aplicação */}
      <Header />

      {/* Barra de pesquisa, controlada pelos estados */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* Lista dos pokémons filtrados */}
      <div className="pokemon-list">
        {filtered.map(pokemon => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      {/* Rodapé fixo no final */}
      <Footer />
    </>
  );
}

export default App;
