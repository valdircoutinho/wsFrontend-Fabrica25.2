import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <h1>Pokédex</h1>
      </div>
      <nav className="nav">
        <a href="/">Home</a>
        <a href="/favoritos">Favoritos</a>
      </nav>

     
    </header>
  );
}

export default Header;
