function VideoSection() {
  return (
    <section>
      <video autoPlay muted loop style={{ width: "100%", borderRadius: "10px" }}>
        <source src="/space.mp4" />
      </video>
    </section>
  );
}

export default VideoSection;