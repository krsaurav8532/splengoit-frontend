import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({ name: "", message: "" });
  const [response, setResponse] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("https://your-backend.onrender.com/api/contact/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    setResponse("Message sent successfully!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Splengo Contact Form</h1>
      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          name="name"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          style={{ padding: "10px", margin: "5px" }}
        />
        <input
          name="message"
          placeholder="Your message"
          value={formData.message}
          onChange={handleChange}
          style={{ padding: "10px", margin: "5px" }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Send
        </button>
      </form>
      <p>{response}</p>
    </div>
  );
}

export default App;
