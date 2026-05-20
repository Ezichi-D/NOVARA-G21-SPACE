function PlanetCard({ planet }) {
  return (
    <div style={{
      background: "#0b1533",
      padding: "15px",
      borderRadius: "10px"
    }}>
      <img src={planet.image} style={{ width: "100%" }} />
      <h3>{planet.name}</h3>
      <p>Distance: {planet.distance}</p>
    </div>
  );
}

export default PlanetCard;