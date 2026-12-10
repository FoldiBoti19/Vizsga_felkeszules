export type OldalNev = 'index' | 'bolygok' | 'hozzaadas' | 'bolygotorles';

interface NavbarProps {
  aktivOldal: OldalNev;
  onValtas: (oldal: OldalNev, url: string) => void;
}

export function Navbar({ aktivOldal, onValtas }: NavbarProps) {
  return (
    <nav className="navbar navbar-expand-md navbar-light d-none d-md-block">
      <div className="container-fluid">
        <div className="collapse navbar-collapse show" id="navbarRealEstateAgency">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a
                className={`nav-link ${aktivOldal === 'index' ? 'active aktiv-menu' : ''}`}
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onValtas('index', '/');
                }}
              >
                Kezdőoldal
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${aktivOldal === 'bolygok' ? 'active aktiv-menu' : ''}`}
                href="/bolygok"
                onClick={(e) => {
                  e.preventDefault();
                  onValtas('bolygok', '/bolygok');
                }}
              >
                A naprendszer égitestjei
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${aktivOldal === 'hozzaadas' ? 'active aktiv-menu' : ''}`}
                href="/hozzaadas"
                onClick={(e) => {
                  e.preventDefault();
                  onValtas('hozzaadas', '/hozzaadas');
                }}
              >
                Új égitest feltöltése
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${aktivOldal === 'bolygotorles' ? 'active aktiv-menu' : ''}`}
                href="/bolygotorles"
                onClick={(e) => {
                  e.preventDefault();
                  onValtas('bolygotorles', '/bolygotorles');
                }}
              >
                Égitest törlése
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}