export interface Stilus {
    id: number;
    stilus_neve: string;
  }
  
  export interface Zenekar {
    id?: number;
    nev: string;
    stilus_id: number;
    stilus_neve?: string;
    orszag: string;
    varos: string;
    aktiv_evek: string;
    tagok: string;
    legsikeresebb_album: string;
    kep_url: string;
  }
  
  const API = 'http://localhost:3000/api';
  
  export async function getZenekarok(): Promise<Zenekar[]> {
    const res = await fetch(`${API}/zenekar`);
    if (!res.ok) throw new Error('Hiba a zenekarok betöltésekor.');
    return res.json();
  }
  
  export async function getStilusok(): Promise<Stilus[]> {
    const res = await fetch(`${API}/stilus`);
    if (!res.ok) throw new Error('Hiba a stílusok betöltésekor.');
    return res.json();
  }
  
  export async function addZenekar(uj: Zenekar): Promise<{ id: number }> {
    const res = await fetch(`${API}/ujzenekar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(uj)
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(typeof data === 'string' ? data : 'Hiányos vagy hibás adatok.');
    }
    return data;
  }