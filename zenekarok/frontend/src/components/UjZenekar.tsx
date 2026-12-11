import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addZenekar, getStilusok } from '../models/bandModel';
import type { Stilus } from '../models/bandModel';
import { hianyosAdat } from '../controller/bandController';
import Menu from './menu';

export default function UjZenekar() {
  const navigate = useNavigate();
  const [stilusok, setStilusok] = useState<Stilus[]>([]);
  const [hiba, setHiba] = useState('');

  const [nev, setNev] = useState('');
  const [stilusId, setStilusId] = useState('');
  const [orszag, setOrszag] = useState('');
  const [varos, setVaros] = useState('');
  const [aktivEvek, setAktivEvek] = useState('');
  const [tagok, setTagok] = useState('');
  const [album, setAlbum] = useState('');
  const [kepUrl, setKepUrl] = useState('');

  useEffect(() => {
    getStilusok()
      .then(setStilusok)
      .catch((err) => setHiba(err.message));
  }, []);

  async function kuldes(e: React.FormEvent) {
    e.preventDefault();
    setHiba('');

    const uj = {
      nev,
      stilus_id: Number(stilusId),
      orszag,
      varos,
      aktiv_evek: aktivEvek,
      tagok,
      legsikeresebb_album: album,
      kep_url: kepUrl
    };

    if (hianyosAdat(uj)) {
      setHiba('Hiányos adatok.');
      return;
    }

    try {
      await addZenekar(uj);
      navigate('/zenekarok');
    } catch (err: any) {
      setHiba(err.message || 'Hiba történt.');
    }
  }

  return (
    <div className="container">
      <Menu />
      <h2 className="mb-2 text-center">Egy új együttes rögzítése</h2>
      <p className="page-help text-center mb-4">Töltse ki az összes mezőt, majd kattintson a Feltöltés gombra.</p>

      <div className="row">
        <div className="offset-lg-3 offset-md-2 col-lg-6 col-md-8 col-12">
          {hiba && <div className="alert alert-danger">{hiba}</div>}

          <form onSubmit={kuldes}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Az együttes neve:</label>
              <input id="name" type="text" className="form-control" value={nev} onChange={(e) => setNev(e.target.value)} />
            </div>

            <div className="mb-3">
              <label htmlFor="tipus" className="form-label">A zenekar stílusa:</label>
              <select id="tipus" className="form-select" value={stilusId} onChange={(e) => setStilusId(e.target.value)}>
                <option value="">Kérem válasszon</option>
                {stilusok.map((s) => (
                  <option key={s.id} value={s.id}>{s.stilus_neve}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="orszag" className="form-label">Az együttes országa:</label>
              <input id="orszag" type="text" className="form-control" value={orszag} onChange={(e) => setOrszag(e.target.value)} />
            </div>

            <div className="mb-3">
              <label htmlFor="varos" className="form-label">Az együttes városa:</label>
              <input id="varos" type="text" className="form-control" value={varos} onChange={(e) => setVaros(e.target.value)} />
            </div>

            <div className="mb-3">
              <label htmlFor="evek" className="form-label">Aktív évek</label>
              <input id="evek" type="text" className="form-control" value={aktivEvek} onChange={(e) => setAktivEvek(e.target.value)} />
            </div>

            <div className="mb-3">
              <label htmlFor="tagok" className="form-label">Tagok</label>
              <input id="tagok" type="text" className="form-control" value={tagok} onChange={(e) => setTagok(e.target.value)} />
            </div>

            <div className="mb-3">
              <label htmlFor="siker" className="form-label">Legsikeresebb album:</label>
              <input id="siker" type="text" className="form-control" value={album} onChange={(e) => setAlbum(e.target.value)} />
            </div>

            <div className="mb-3">
              <label htmlFor="kep_url" className="form-label">Az együttesről készült fénykép linkje</label>
              <input id="kep_url" type="url" className="form-control" value={kepUrl} onChange={(e) => setKepUrl(e.target.value)} />
            </div>

            <div className="mb-3 text-center">
              <button type="submit" className="btn btn-secondary px-5">Feltöltés</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}