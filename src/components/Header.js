import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Header() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="tela-header">
      <img src="/foodtruckescrito.png" alt="Logo" className="tela-logo" />

      {user && (
        <div className="header-user">
          <span>Olá, {user.name}! 👋</span>
          <button onClick={logout}>Sair</button>
        </div>
      )}
    </header>
  );
}

export default Header;
