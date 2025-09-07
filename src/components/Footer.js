import React from "react";
import "../pages/screen.css";

function Footer() {
  return (
    <footer className="tela-footer">
      <p>
        © {new Date().getFullYear()} No Ludar Food Truck - Todos os direitos
        reservados.
      </p>
      <img
        src="/truck-2.png"
        alt="No Ludar Food Truck"
        className="tela-logo-footer"
      />
    </footer>
  );
}

export default Footer;
