import { useEffect, useState } from "react";
import PlanetCard from "./PlanetCard";

function PlanetSection() {
  const [planets, setPlanets] = useState([]);

  useEffect(() => {
    fetch("https://anurella.github.io/json/planets.json")
      .then(res => res.json())
      .then(data => setPlanets(data));
  }, []);

  return (
    <section id="planets">
      <h2>Planets</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px"
      }}>
        {planets.map((p, i) => (
          <PlanetCard key={i} planet={p} />
        ))}
      </div>
    </section>
  );
}

export default PlanetSection;