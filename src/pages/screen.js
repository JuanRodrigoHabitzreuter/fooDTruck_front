import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Pagamento from "./sale";
import Login from "./user";
import Cardapio from "./menu";
import Usuario from "./user";
import Produtos from "./products";
import Relatorios from "./sale";
import "./screen.css";

function ScreenMain() {
  return (
    <div className="tela-inicial-container">
      {/* HEADER */}
      <header className="tela-header">
        <img
          src="/foodtruckescrito.png"
          alt="No Ludar Food Truck"
          className="tela-logo"
        />
      </header>

      {/* NAV */}
      <div className="tela-nav-section">
        <img src="/hamburgers.png" alt="Hambúrguer" className="tela-img" />

        <nav className="tela-navegacao">
          <ul className="tela-lista-links">
            <li><Link to="/login" className="tela-link">Login</Link></li>
            <li><Link to="/sale" className="tela-link">Pedido</Link></li>
            <li><Link to="/menu" className="tela-link">Cardápio</Link></li>
            <li><Link to="/user" className="tela-link">Usuário</Link></li>
            <li><Link to="/products" className="tela-link">Produtos</Link></li>
            <li><Link to="/reports" className="tela-link">Relatórios</Link></li>
          </ul>
        </nav>

        <img src="/hotdog.png" alt="Hot Dog" className="tela-img" />
      </div>

      {/* CONTEÚDO */}
      <main className="tela-rotas-container">
        <Routes>
          <Route path="/sale" element={<Pagamento />} />
          <Route path="/reports" element={<Relatorios />} />
          <Route path="/login" element={<Login />} />
          <Route path="/user" element={<Usuario />} />
          <Route path="/products" element={<Produtos />} />
          <Route path="/menu" element={<Cardapio />} />
        </Routes>
      </main>

      {/* FOOTER */}
      <footer className="tela-footer">
        <p>
          © {new Date().getFullYear()} No Ludar Food Truck - Todos os direitos reservados.
        </p>
        <img
          src="/truck-2.png"
          alt="No Ludar Food Truck"
          className="tela-logo-footer"
        />
      </footer>
    </div>
  );
}

export default ScreenMain;
