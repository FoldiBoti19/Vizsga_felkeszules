import { useState } from 'react';
import { Navbar, type OldalNev } from './components/Navbar';
import './style.css';

export function App() {
  // Ez tárolja, éppen melyik nézet látszik a képernyőn
  const [aktivOldal, setAktivOldal] = useState<OldalNev>('index');

  const valtOldalra = (celOldal: OldalNev, url: string) => {
    window.history.pushState({}, '', url);
    setAktivOldal(celOldal);
  };

  return (
    <div lang="hu">
      <div className="container-fluid">
        {/* 1. Közös navigációs sáv minden nézet tetején */}
        <Navbar aktivOldal={aktivOldal} onValtas={valtOldalra} />

        {/* 2. Kezdőoldal (már működik a nézetváltás) */}
        {aktivOldal === 'index' && (
          <div className="start w-100">
            <h1 className="text-left pt-2 pt-lg-5">A naprendszer bolygói</h1>
            <div className="row">
              <div className="col-12 col-sm-6 text-center">
                <a
                  className="btn btn-secondary"
                  href="/bolygotorles"
                  onClick={(e) => {
                    e.preventDefault();
                    valtOldalra('bolygotorles', '/bolygotorles');
                  }}
                >
                  Égitestek törlése
                </a>
              </div>
              <div className="col-12 col-sm-6 text-center">
                <a
                  className="btn btn-secondary"
                  href="/hozzaadas"
                  onClick={(e) => {
                    e.preventDefault();
                    valtOldalra('hozzaadas', '/hozzaadas');
                  }}
                >
                  Új bolygó rögzítése
                </a>
              </div>
            </div>
          </div>
        )}

        {/* 3. Bolygók listája - MÉG FÉLKÉSZ (ide jön majd a BolygokKomponens + backend adatok) */}
        {aktivOldal === 'bolygok' && (
          <section className="py-3">
            <h2 className="mb-4 text-center">Égitestek listája</h2>
            <p className="text-center">
              Munka folyamatban: ide jönnek majd az adatbázisból érkező bolygókártyák.
            </p>
          </section>
        )}

        {/* 4. Új égitest felvétele - MÉG FÉLKÉSZ (ide jön az űrlap és a POST kérés) */}
        {aktivOldal === 'hozzaadas' && (
          <section className="py-3">
            <h2 className="mb-4 text-center">Új égitest rögzítése</h2>
            <p className="text-center">
              Munka folyamatban: ide építjük fel az új égitest űrlapját.
            </p>
          </section>
        )}

        {/* 5. Égitest törlése - MÉG FÉLKÉSZ (ide jön a törlő űrlap és a DELETE kérés) */}
        {aktivOldal === 'bolygotorles' && (
          <section className="py-3">
            <h2 className="mb-4 text-center">Égitest törlése</h2>
            <p className="text-center">
              Munka folyamatban: ide építjük fel a törlő űrlapot.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}

export default App;