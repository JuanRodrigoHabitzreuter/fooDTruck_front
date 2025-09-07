import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Pagamento from './pages/sale';
import Login from './pages/login';
import Cardapio from './pages/menu';
import Usuario from './pages/user';
import Produtos from './pages/products';
import Relatorios from './pages/reports';
import ScreenMain from './pages/screen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ScreenMain />} /> {/* Tela inicial com menu */}
        <Route path="/sale" element={<Pagamento />} />
        <Route path="/reports" element={<Relatorios />} />
        <Route path="/user" element={<Usuario />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products" element={<Produtos />} />
        <Route path="/menu" element={<Cardapio />} />  
      </Routes>
    </BrowserRouter>
  );
}

export default App;
