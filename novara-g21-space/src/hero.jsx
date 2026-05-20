function Hero() {

  const scrollToPlanets = () => {
    document.getElementById("planets")
      .scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section style={{ textAlign: "center", paddingTop: "120px" }}>
      <h1>Explore Our Solar System</h1>
      <p>Learn about planets using real data</p>

      <button onClick={scrollToPlanets}>
        Explore the Data
      </button>
    </section>
  );
}

export default Hero;