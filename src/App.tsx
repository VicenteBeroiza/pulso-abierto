import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CryptoDetailPage } from './pages/CryptoDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <header className="site-header">
        <nav aria-label="Navegación principal">
          <Link to="/">Pulso Abierto</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/criptomonedas/:id" element={<CryptoDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <footer className="site-footer">
        <p>Pulso Abierto — Datos de mercado vía CoinGecko API</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;