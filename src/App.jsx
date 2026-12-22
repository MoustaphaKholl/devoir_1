
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

function App() {
  const [films, setFilms] = useState([]);
function ajouterFilm(nouveauFilm) {
    setFilms([...films, nouveauFilm]);
  }
  return (
    <>
      <Navbar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route
            path="/films"
            element={<Films films={films} />}/>
          <Route
            path="/ajouter"
            element={<AjouterFilm onAjouter={ajouterFilm} />}/>
          <Route
            path="/favoris"
            element={<Favoris />}/> 
        </Routes>
      </main>
    </>
  );
}

export default App;

