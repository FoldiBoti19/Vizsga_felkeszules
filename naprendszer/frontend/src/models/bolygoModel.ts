export interface Bolygo {
    bolygo_id: number;
    neve: string;
    tipus_id: number;
    tipus_neve: string;
    tomeg: number;
    egyenlitori_sugar: number;
    holdak_szama: number;
    nap_tavolsag: number;
    fold_tavolsag: number;
    leiras: string;
    kepUrl: string;
  }
  
  export interface BolygoTipus {
    tipus_id: number;
    tipus_neve: string;
  }
  
  export interface UjBolygoAdat {
    neve: string;
    tipus_id: number;
    tomeg: number;
    egyenlitori_sugar: number;
    holdak_szama: number;
    nap_tavolsag: number;
    fold_tavolsag: number;
    leiras: string;
  }
  
  const API_BASE = 'http://localhost:3000';
  
  const KEPEK_NEV_ALAPJAN: Record<string, string> = {
    merkur: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg',
    venusz: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Venus-real_color.jpg/600px-Venus-real_color.jpg',
    fold: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/The_Blue_Marble_%28remastered%29.jpg/600px-The_Blue_Marble_%28remastered%29.jpg',
    mars: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/600px-OSIRIS_Mars_true_color.jpg',
    jupiter: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Jupiter.jpg/600px-Jupiter.jpg',
    szaturnusz: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/600px-Saturn_during_Equinox.jpg',
    neptunusz: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Neptune_Full.jpg/600px-Neptune_Full.jpg',
    uranusz: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Uranus2.jpg/600px-Uranus2.jpg',
  };
  
  function ekezetNelkul(szoveg: string): string {
    return szoveg
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }
  
  export function getKepUrl(nev: string): string {
    const kulcs = ekezetNelkul(nev);
    return KEPEK_NEV_ALAPJAN[kulcs] || '/img/solar-system.jpg';
  }
  
  export const bolygoModel = {
    async lekerBolygok(): Promise<Bolygo[]> {
      const res = await fetch(`${API_BASE}/bolygok`);
      if (!res.ok) {
        throw new Error('Nem sikerült lekérdezni a bolygókat a szerverről.');
      }
      const adatok = await res.json();
      return adatok.map((b: Partial<Bolygo>) => ({
        bolygo_id: Number(b.bolygo_id),
        neve: String(b.neve || ''),
        tipus_id: Number(b.tipus_id || 1),
        tipus_neve:
          b.tipus_neve ||
          (Number(b.tipus_id) === 2
            ? 'Gázóriás'
            : Number(b.tipus_id) === 3
              ? 'Jégóriás'
              : 'Föld típusú bolygó'),
        tomeg: Number(b.tomeg ?? 0),
        egyenlitori_sugar: Number(b.egyenlitori_sugar ?? 0),
        holdak_szama: Number(b.holdak_szama ?? 0),
        nap_tavolsag: Number(b.nap_tavolsag ?? 0),
        fold_tavolsag: Number(b.fold_tavolsag ?? 0),
        leiras: String(b.leiras || ''),
        kepUrl: getKepUrl(String(b.neve || '')),
      }));
    },
  
    async lekerTipusok(): Promise<BolygoTipus[]> {
      const res = await fetch(`${API_BASE}/tipusok`);
      if (!res.ok) {
        throw new Error('Nem sikerült lekérdezni a típusokat.');
      }
      return res.json();
    },
  
    async letrehozBolygo(adat: UjBolygoAdat): Promise<void> {
      const res = await fetch(`${API_BASE}/ujbolygo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adat),
      });
      if (!res.ok) {
        const hiba = await res.json().catch(() => ({}));
        throw new Error(hiba.error || 'Sikertelen rögzítés.');
      }
    },
  
    async torolBolygoIdAlapjan(id: number): Promise<void> {
      const res = await fetch(`${API_BASE}/torles/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const hiba = await res.json().catch(() => ({}));
        throw new Error(hiba.message || hiba.error || 'Sikertelen törlés.');
      }
    },
  
    szamolUtazasiIdoFenysebesseggel(foldTavolsagAu: number): string {
      const nap = Math.max(0, foldTavolsagAu) * 0.005775;
      if (nap < 1) {
        return 'Kevesebb mint 1 nap';
      }
      return `${nap.toFixed(2)} nap`;
    },
  };