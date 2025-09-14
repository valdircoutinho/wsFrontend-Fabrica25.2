import React, { useState } from "react"; // Importa o React e o hook useState
import "./PokemonCard.css";

// Componente funcional que recebe a prop 'pokemon'
function PokemonCard({ pokemon }) {
  // Cria um estado para controlar se os detalhes do Pokémon estão visíveis ou não
  const [showDetails, setShowDetails] = useState(false);

  return (
    // Container principal do cartão do Pokémon
    <div className="pokemon-card">
      {/* Nome e ID do Pokémon */}
      <h3>{pokemon.name} #{pokemon.id}</h3>

      {/* Imagem do Pokémon */}
      <img
        src={pokemon.sprites.front_default} // URL da imagem do Pokémon
        alt={pokemon.name} // Texto alternativo caso a imagem não carregue
      />

      {/* Botão para alternar a exibição dos detalhes */}
      <button onClick={() => setShowDetails(!showDetails)}>
        {/* Se showDetails for true, mostra "Ver menos", senão "Ver mais" */}
        {showDetails ? "Ver menos" : "Ver mais"}
      </button>

      {/* Condicional: se showDetails for true, mostra informações extras */}
      {showDetails && (
        <div className="details">
          {/* Peso do Pokémon */}
          <p><strong>Peso:</strong> {pokemon.weight}</p>

          {/* Experiência base do Pokémon */}
          <p><strong>Experiência Base:</strong> {pokemon.base_experience}</p>

          {/* Tipos do Pokémon */}
          <p>
            <strong>Tipos:</strong>{" "}
            {/* Percorre a lista de tipos e junta em uma string separada por vírgula */}
            {pokemon.types.map((t) => t.type.name).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}

// Exporta o componente para ser usado em outros arquivos
export default PokemonCard;
