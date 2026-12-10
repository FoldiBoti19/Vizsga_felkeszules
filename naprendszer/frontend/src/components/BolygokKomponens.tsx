import { useState } from 'react';
import type { Bolygo } from '../models/bolygoModel';

interface BolygokKomponensProps {
  bolygok: Bolygo[];
  toltes: boolean;
  szamolOdautazas: (foldTavolsag: number) => string;
}

export function BolygokKomponens({
  bolygok,
  toltes,
  szamolOdautazas,
}: BolygokKomponensProps) {
  const [utazasiInfo, setUtazasiInfo] = useState<{ id: number; szoveg: string } | null>(null);

  return (
    <section className="py-3">
      <h2 className="mb-4 text-center">Égitestek listája</h2>
      {toltes ? (
        <p className="text-center">Adatok betöltése...</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3">
          {bolygok.map((b) => (
            <div className="col" key={b.bolygo_id}>
              <div className="card border-light h-100 mb-3">
                <div className="card-header bg-secondary">
                  <span className="fw-bold bolygo-cim">
                    {b.neve} - {b.tipus_neve}
                  </span>
                </div>
                <div className="card-body">
                  <table className="table table-sm table-bordered mb-2">
                    <tbody>
                      <tr>
                        <th>Tömege</th>
                        <td>{b.tomeg}</td>
                      </tr>
                      <tr>
                        <th>Egyenlítőnél sugara</th>
                        <td>{b.egyenlitori_sugar}</td>
                      </tr>
                      <tr>
                        <th>Holdak száma</th>
                        <td>{b.holdak_szama}</td>
                      </tr>
                      <tr>
                        <th>Távolsága a Naptól</th>
                        <td>{b.nap_tavolsag}</td>
                      </tr>
                      <tr>
                        <th>Távolsága a Földtől</th>
                        <td>{b.fold_tavolsag}</td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="card-text">Legfontosabbak róla: {b.leiras}</p>
                  {utazasiInfo?.id === b.bolygo_id && (
                    <div className="alert alert-info py-2 px-2 small mb-0">
                      Fénysebességgel: <strong>{utazasiInfo.szoveg}</strong>
                    </div>
                  )}
                </div>
                <img className="card-img-bottom p-2 img-fluid" alt={b.neve} src={b.kepUrl} />
                <div className="card-footer text-center">
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-3"
                    onClick={() =>
                      setUtazasiInfo({
                        id: b.bolygo_id,
                        szoveg: szamolOdautazas(b.fold_tavolsag),
                      })
                    }
                  >
                    Az odautazáshoz szükséges idő
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}