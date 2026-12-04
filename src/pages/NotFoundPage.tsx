import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main id="main-content">
      <h1>Página no encontrada</h1>
      <p>La dirección solicitada no existe dentro de Pulso Abierto.</p>
      <p>
        <Link to="/">Ir a la página principal</Link>
      </p>
    </main>
  );
}