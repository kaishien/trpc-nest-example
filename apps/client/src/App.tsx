import { reatomComponent } from "@reatom/react";
import "./App.css";
import {
  charactersPreview,
  endpointsData,
  episodesPreview,
  healthStatus,
  locationsPreview,
  overviewCounts,
  pageError,
} from "./model";

const App = reatomComponent(() => {
  const health = healthStatus();
  const endpoints = endpointsData();
  const characters = charactersPreview();
  const episodes = episodesPreview();
  const locations = locationsPreview();
  const counts = overviewCounts();
  const error = pageError();

  return (
    <main className="page">
      <header className="hero">
        <h1>tRPC BFF Showcase</h1>
        <p>
          Frontend calls a typed contract, BFF talks to a larger backend client
          (`rickmortyapi`).
        </p>
        <div className="meta">
          <span>health: {health}</span>
          <span>
            overview: c{counts.characters}/e{counts.episodes}/l
            {counts.locations}
          </span>
        </div>
      </header>

      {error ? <p className="error">{error}</p> : null}

      <section>
        <h2>Endpoints</h2>
        <div className="chips">
          {endpoints ? (
            Object.entries(endpoints).map(([name, url]) => (
              <code key={name}>
                {name}: {url}
              </code>
            ))
          ) : (
            <code>loading...</code>
          )}
        </div>
      </section>

      <section>
        <h2>Characters</h2>
        <div className="grid">
          {characters.map((character) => (
            <article key={character.id} className="card">
              <img src={character.image} alt={character.name} />
              <h3>{character.name}</h3>
              <p>{character.species}</p>
              <small>{character.status}</small>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Episodes</h2>
        <div className="grid">
          {episodes.map((episode) => (
            <article key={episode.id} className="card">
              <h3>{episode.name}</h3>
              <p>{episode.code}</p>
              <small>{episode.airDate}</small>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Locations</h2>
        <div className="grid">
          {locations.map((location) => (
            <article key={location.id} className="card">
              <h3>{location.name}</h3>
              <p>{location.type}</p>
              <small>{location.dimension}</small>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <code>
          Procedures: health.status, meta.endpoints, home.overview,
          characters.list
        </code>
      </footer>
    </main>
  );
}, "App");

export default App;
