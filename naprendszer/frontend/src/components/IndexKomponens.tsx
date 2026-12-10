import type { OldalNev } from './Navbar';

interface IndexKomponensProps {
  onValtas: (celOldal: OldalNev, url: string) => void;
}

export function IndexKomponens({ onValtas }: IndexKomponensProps) {
  return (
    <section className="start position-relative overflow-hidden my-2">
      <div className="bg-dark bg-opacity-75 text-white px-4 py-3">
        <h1 className="display-6 fw-normal m-0">A naprendszer bolygói</h1>
      </div>

      <div className="d-flex flex-column justify-content-end p-4" style={{ minHeight: '460px' }}>
        <div className="row g-4">
          <div className="col-12 col-md-6">
            <button
              type="button"
              className="btn btn-secondary w-100 py-2 opacity-75"
              onClick={() => onValtas('bolygotorles', '/bolygotorles')}
            >
              Égitest törlése
            </button>
          </div>
          <div className="col-12 col-md-6">
            <button
              type="button"
              className="btn btn-secondary w-100 py-2 opacity-75"
              onClick={() => onValtas('hozzaadas', '/hozzaadas')}
            >
              Új égitest rögzítése
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}