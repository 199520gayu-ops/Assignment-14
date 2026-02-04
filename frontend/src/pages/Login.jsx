import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", {
        email: e.target.email.value,
        password: e.target.password.value,
      });

      // ✅ Save token
      localStorage.setItem("token", res.data.token);

      // ✅ Redirect
      window.location.href = "/dashboard";
    } catch (err) {
      // 🔴 Proper error handling
      if (err.response) {
        // Backend responded with error
        setError(err.response.data.message || "Login failed");
      } else if (err.request) {
        // Request made but no response
        setError("Server not responding. Please try again later.");
      } else {
        // Something else
        setError("Something went wrong. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.centerBox}>
        <form onSubmit={submit} style={styles.card}>
          <h2 style={styles.title}>CRM Login</h2>
          <p style={styles.subtitle}>Welcome back 👋</p>

          {/* ❌ Error Message */}
          {error && <div style={styles.error}>{error}</div>}

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            required
            style={styles.input}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <p style={styles.footerText}>
            Don’t have an account?{" "}
            <Link to="/register" style={styles.link}>
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
const styles = {
 
  page: {
    height: "100vh",
    width: "100vw",
    
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  centerBox: {
    width: "100%",
    padding: "20px",
    display: "flex",
    justifyContent: "center",
  },

  card: {
    background: "#fff",
    padding: "32px",
    width: "100%",
    maxWidth: "380px",
    borderRadius: "14px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.18)",
    textAlign: "center",
  },

  title: {
    fontSize: "26px",
    fontWeight: "600",
    marginBottom: "6px",
  },

  subtitle: {
    color: "#666",
    marginBottom: "22px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    opacity: 1,
  },

  footerText: {
    marginTop: "16px",
    fontSize: "14px",
  },

  link: {
    color: "#667eea",
    fontWeight: "500",
    textDecoration: "none",
  },

  error: {
    background: "#ffe6e6",
    color: "#b00020",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "15px",
    fontSize: "14px",
  },
};
