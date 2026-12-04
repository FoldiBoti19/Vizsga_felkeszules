export type OldalNev = 'index' | 'bolygok' | 'hozzaadas' | 'bolygotorles';

interface NavbarProps {
  aktivOldal: OldalNev;
  onValtas: (oldal: OldalNev, url: string) => void;
}

