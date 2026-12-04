import type { QueryStatus } from '../types/crypto';

interface StatusBannerProps {
  status: QueryStatus;
  errorMessage: string | null;
  onRetry: () => void;
}

export function StatusBanner({
  status,
  errorMessage,
  onRetry,
}: StatusBannerProps) {
  if (status === 'success') {
    return null;
  }

  if (status === 'idle') {
    return (
      <section aria-live="polite">
        <p>Presiona «Consultar precios» para obtener los valores actuales en USD.</p>
      </section>
    );
  }

  if (status === 'loading') {
    return (
      <section aria-live="polite">
        <p>Cargando cotizaciones desde CoinGecko...</p>
      </section>
    );
  }

  if (status === 'empty') {
    return (
      <section aria-live="polite">
        <p>No se encontraron criptomonedas que coincidan con la consulta o filtro actual.</p>
      </section>
    );
  }

  return (
    <section role="alert" aria-live="assertive">
      <p>[Error] {errorMessage ?? 'No fue posible obtener los datos.'}</p>
      <button type="button" onClick={onRetry}>
        Reintentar consulta
      </button>
    </section>
  );
}