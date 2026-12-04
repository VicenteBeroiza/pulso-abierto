import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FavoriteButton } from '../components/FavoriteButton';
import { fetchCryptoPrices } from '../services/coingecko';
import { isValidCryptoId, type CryptoItem } from '../types/crypto';
import { formatUsdPrice } from '../utils/formatCurrency';

type DetailStatus = 'loading' | 'success' | 'not-found' | 'error';

export function CryptoDetailPage() {
  const { id } = useParams<{ id: string }>();
  const isKnownId = isValidCryptoId(id);

  const [status, setStatus] = useState<DetailStatus>(
    isKnownId ? 'loading' : 'not-found'
  );
  const [crypto, setCrypto] = useState<CryptoItem | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    if (!isKnownId || !id) {
      setStatus('not-found');
      setCrypto(null);
      return;
    }

    let active = true;
    setStatus('loading');
    setErrorMessage('');

    fetchCryptoPrices()
      .then((list) => {
        if (!active) return;
        const found = list.find((item) => item.id === id);
        if (!found) {
          setStatus('not-found');
          setCrypto(null);
          return;
        }
        setCrypto(found);
        setStatus('success');
      })
      .catch((err: unknown) => {
        if (!active) return;
        setStatus('error');
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'No fue posible obtener el detalle de la criptomoneda.'
        );
      });

    return () => {
      active = false;
    };
  }, [id, isKnownId, reloadTick]);

  return (
    <main id="main-content" tabIndex={-1}>
      <p>
        <Link to="/">Volver al monitor</Link>
      </p>

      {status === 'loading' && (
        <section aria-live="polite">
          <p>Cargando detalle de {id}...</p>
        </section>
      )}

      {status === 'not-found' && (
        <section aria-live="polite">
          <h1>Criptomoneda no encontrada</h1>
          <p>
            No existe un registro para el identificador <strong>{id}</strong>.
          </p>
        </section>
      )}

      {status === 'error' && (
        <section role="alert" aria-live="assertive">
          <h1>Error al cargar el detalle</h1>
          <p>{errorMessage}</p>
          <button type="button" onClick={() => setReloadTick((prev) => prev + 1)}>
            Reintentar
          </button>
        </section>
      )}

      {status === 'success' && crypto && (
        <article>
          <header>
            <h1>
              {crypto.name} ({crypto.symbol})
            </h1>
          </header>
          <p>
            <strong>Precio actual (USD):</strong> {formatUsdPrice(crypto.priceUsd)}
          </p>
          <p>{crypto.summary}</p>
          <FavoriteButton cryptoId={crypto.id} />
        </article>
      )}
    </main>
  );
}