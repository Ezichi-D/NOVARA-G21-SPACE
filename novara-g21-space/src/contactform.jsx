function ContactForm() {

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("https://whitebricks.com/tsacademy.php", {
      method: "POST",
      body: new FormData(e.target)
    });

    alert("Submitted successfully!");
  };

  return (
    <section id="contact">
      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" required />
        <input name="email" placeholder="Email" required />
        <textarea name="message" placeholder="Message" required />

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default ContactForm;