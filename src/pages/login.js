import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import api from "../api/axios";
import "../pages/screen.css";

function Login() {
  const [registry, setRegistry] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const registryNumber = Number(registry);
      if (isNaN(registryNumber)) {
        setError("⚠️ Matrícula inválida. Use apenas números.");
        return;
      }

      const res = await api.post("/login", {
        email,
        registry: registryNumber,
        password,
      });

      if (res.data.success) {
        console.log("✅ Login bem-sucedido:", res.data);

        // salva no contexto + localStorage
        login(res.data.user, res.data.token);

        navigate("/");
      } else {
        setError(res.data.message || "⚠️ Login falhou.");
      }
    } catch (err) {
      console.error("❌ Erro ao fazer login:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "⚠️ Erro interno do servidor."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tela-inicial-container">
      <Header />

      <main className="login-container">
        <h2 style={{ textAlign: "center" }}>Login</h2> {/* 👈 centralizado */}
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="order-form">
          <input
            type="email"
            placeholder="Preencha seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
          <input
            type="text"
            placeholder="Preencha sua matrícula"
            value={registry}
            onChange={(e) => setRegistry(e.target.value)}
            required
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Preencha sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
}

export default Login;
