import type { Zenekar } from '../models/bandModel';

export function szamolAktivEvek(aktivEvek: string): string {
  const reszek = aktivEvek.replace('–', '-').split('-').map((x) => x.trim().toLowerCase());
  const kezdo = parseInt(reszek[0], 10);
  if (isNaN(kezdo)) return 'Nem számolható ki.';

  const veg =
    !reszek[1] || reszek[1].includes('napjaink')
      ? 2025
      : parseInt(reszek[1], 10) || 2025;

  return `${Math.max(0, veg - kezdo)} év`;
}

export function hianyosAdat(z: Zenekar): boolean {
  return (
    !z.nev.trim() ||
    !z.stilus_id ||
    !z.orszag.trim() ||
    !z.varos.trim() ||
    !z.aktiv_evek.trim() ||
    !z.tagok.trim() ||
    !z.legsikeresebb_album.trim() ||
    !z.kep_url.trim()
  );
}