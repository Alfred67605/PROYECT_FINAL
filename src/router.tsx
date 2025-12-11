import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './componentes/Header';
import Footer from './componentes/Footer';
import Home from './pages/Home';
import Contacto from './pages/Contacto';
import Resumen from './pages/Resumen';
import CategoryPage from './pages/CategoryPage';

export default function Router() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/resumen" element={<Resumen />} />
          <Route path="/categoria/:categoryName" element={<CategoryPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}