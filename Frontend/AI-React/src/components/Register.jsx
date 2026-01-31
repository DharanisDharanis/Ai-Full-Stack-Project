import React, { useState } from "react";
import { registerUser } from "./Api"; // Ensure file name matches exactly

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // For success/error messages
  const [loading, setLoading] = useState(false); // Optional: show loading

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      setMessage("All fields are required!");
      return;
    }

    try {
      setLoading(true);
      const response = await registerUser({ name, email, password });

      // Show success message
      setMessage(`User ${response.data.name} registered successfully!`);

      // Log saved user in browser console
      console.log("Saved user (frontend):", response.data);

      // Clear form
      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.error("Registration failed:", error.response || error);
      setMessage("Failed to register user. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "350px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Register Account</h2>

        <label>Name:</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password:</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          style={{
            marginTop: "15px",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          disabled={loading}
        >
          {loading ? "Registering..." : "Register"}
        </button>

        {message && (
          <p
            style={{
              marginTop: "10px",
              textAlign: "center",
              color: message.includes("successfully") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}

        <p style={{ marginTop: "20px", fontSize: "12px", textAlign: "center", color: "#555" }}>
          Already have an account? <a href="/login">Login here</a>
        </p>
      </form>
    </div>
  );
}
