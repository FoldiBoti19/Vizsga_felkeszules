import { useEffect, useState } from 'react';
import { useBolygoController } from './controllers/useBolygoController';
import { Navbar, type OldalNev } from './components/Navbar';
import { IndexKomponens } from './components/IndexKomponens';
import { BolygokKomponens } from './components/BolygokKomponens';
import { HozzaadasKomponens } from './components/HozzaadasKomponens';
import { BolygotorlesKomponens } from './components/BolygotorlesKomponens';
import './style.css';

function oldaltKeresUrlAlapjan(pathname: string): OldalNev {
  if (pathname.startsWith('/bolygok')) return 'bolygok';
  if (pathname.startsWith('/hozzaadas')) return 'hozzaadas';
  if (pathname.startsWith('/bolygotorles')) return 'bolygotorles';
  return 'index';
}

export function App() {
  const [aktivOldal, setAktivOldal] = useState<OldalNev>(() =>
    oldaltKeresUrlAlapjan(window.location.pathname)
  );

  const {
    bolygok,
    tipusok,
    toltes,
    hibaUzenet,
    sikerUzenet,
    rogzitBolygo,
    torolBolygoNevVagyIdAlapjan,
    szamolOdautazas,
  } = useBolygoController();

  useEffect(() => {
    const onPopState = () => {
      setAktivOldal(oldaltKeresUrlAlapjan(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const valtOldalra = (celOldal: OldalNev, url: string) => {
    window.history.pushState({}, '', url);
    setAktivOldal(celOldal);
  };

  return (
    <div lang="hu">
      <div className="container-fluid">
        <Navbar aktivOldal={aktivOldal} onValtas={valtOldalra} />

        {hibaUzenet && (
          <div className="alert alert-danger mt-2" role="alert">
            {hibaUzenet} (Ha még nem indítottad el a backendet, ez normális.)
          </div>
        )}
        {sikerUzenet && (
          <div className="alert alert-success mt-2" role="alert">
            {sikerUzenet}
          </div>
        )}

        {aktivOldal === 'index' && <IndexKomponens onValtas={valtOldalra} />}

        {aktivOldal === 'bolygok' && (
          <BolygokKomponens
            bolygok={bolygok}
            toltes={toltes}
            szamolOdautazas={szamolOdautazas}
          />
        )}

        {aktivOldal === 'hozzaadas' && (
          <HozzaadasKomponens
            tipusok={tipusok}
            onRogzit={rogzitBolygo}
            onSikerUtan={() => valtOldalra('bolygok', '/bolygok')}
          />
        )}

{aktivOldal === 'bolygotorles' && (
          <BolygotorlesKomponens onTorol={torolBolygoNevVagyIdAlapjan} />
        )}
      </div>
    </div>
  );
}

export default App;