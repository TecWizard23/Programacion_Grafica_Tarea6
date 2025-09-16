import React, { useEffect, useState } from "react";
import { getPeliculas } from "./api";

interface Film {
  id: string;
  title: string;
  description: string;
  image: string;
}

const App: React.FC = () => {
  const [films, setFilms] = useState<Film[]>([]);

  useEffect(() => {
    getPeliculas().then((data) => setFilms(data));
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <h1>🎬 Cartelera Studio Ghibli</h1>
      </header>

      <main className="grid-container">
        {films.map((film) => (
          <div key={film.id} className="card">
            <img src={film.image} alt={film.title} className="card-image" />
            <div className="card-body">
              <h2 className="card-title">{film.title}</h2>
              <p className="card-description">{film.description}</p>
              <button className="card-button">Ver más</button>
            </div>
          </div>
        ))}
      </main>

      <footer className="footer">
        <p>✨ Inspirado en el universo de Studio Ghibli ✨</p>
      </footer>
    </div>
  );
};

export default App;
