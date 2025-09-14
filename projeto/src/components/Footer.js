import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© 2025 PokeDex por Valdir Coutinho</p>

        <nav className="footer-links">
          <a href="https://pokeapi.co" target="_blank" rel="pokemo">
            PokeAPI
          </a>
          <a href="https://github.com/" target="_blank" rel="link do git">
            GitHub
          </a>
          <a href="https://www.pokemon.com/br/pokedex">Sobre</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
