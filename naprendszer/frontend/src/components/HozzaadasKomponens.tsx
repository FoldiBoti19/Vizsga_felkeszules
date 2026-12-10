import React, { useState } from 'react';
import type { BolygoTipus, UjBolygoAdat } from '../models/bolygoModel';

interface HozzaadasKomponensProps {
  tipusok: BolygoTipus[];
  onRogzit: (adat: UjBolygoAdat) => Promise<boolean>;
  onSikerUtan: () => void;
}

export function HozzaadasKomponens({
  tipusok,
  onRogzit,
  onSikerUtan,
}: HozzaadasKomponensProps) {
  const [tipus, setTipus] = useState<string>('1');
  const [name, setName] = useState<string>('');
  const [tomeg, setTomeg] = useState<string>('');
  const [sugar, setSugar] = useState<string>('');
  const [hold, setHold] = useState<string>('0');
  const [naptav, setNaptav] = useState<string>('');
  const [foldtav, setFoldtav] = useState<string>('');
  const [info, setInfo] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const siker = await onRogzit({
      neve: name.trim(),
      tipus_id: Number(tipus) || 1,
      tomeg: Number(tomeg) || 0,
      egyenlitori_sugar: Number(sugar) || 0,
      holdak_szama: Number(hold) || 0,
      nap_tavolsag: Number(naptav) || 0,
      fold_tavolsag: Number(foldtav) || 0,
      leiras: info.trim(),
    });

    if (siker) {
      setName('');
      setTomeg('');
      setSugar('');
      setHold('0');
      setNaptav('');
      setFoldtav('');
      setInfo('');
      onSikerUtan();
    }
  };

  return (
    <section className="py-3">
      <h2 className="mb-4 text-center">Új égitest rögzítése</h2>
      <form onSubmit={handleSubmit} className="row">
        <div className="offset-lg-3 offset-md-2 col-lg-6 col-md-8 col-12">
          <div className="mb-3">
            <label htmlFor="tipus" className="form-label">
              Égitest típusa
            </label>
            <select
              className="form-select"
              id="tipus"
              value={tipus}
              onChange={(e) => setTipus(e.target.value)}
            >
              {tipusok.length > 0 ? (
                tipusok.map((t) => (
                  <option key={t.tipus_id} value={t.tipus_id}>
                    {t.tipus_neve}
                  </option>
                ))
              ) : (
                <>
                  <option value="1">Föld típusú bolygó</option>
                  <option value="2">Gázóriás</option>
                  <option value="3">Jégóriás</option>
                </>
              )}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Az égitest neve:
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="tomeg" className="form-label">
              Tömege:
            </label>
            <input
              type="number"
              step="any"
              className="form-control"
              id="tomeg"
              value={tomeg}
              onChange={(e) => setTomeg(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="sugar" className="form-label">
              Sugara az egyenlítőnél
            </label>
            <input
              type="number"
              step="any"
              className="form-control"
              id="sugar"
              value={sugar}
              onChange={(e) => setSugar(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="hold" className="form-label">
              Holdak száma
            </label>
            <input
              type="number"
              className="form-control"
              id="hold"
              placeholder="0"
              value={hold}
              onChange={(e) => setHold(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="naptav" className="form-label">
              Távolság a Naptól
            </label>
            <input
              type="number"
              step="any"
              className="form-control"
              id="naptav"
              value={naptav}
              onChange={(e) => setNaptav(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="foldtav" className="form-label">
              Távolság a földtől
            </label>
            <input
              type="number"
              step="any"
              className="form-control"
              id="foldtav"
              value={foldtav}
              onChange={(e) => setFoldtav(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="info" className="form-label">
              Főbb tudnivaló az égitestről
            </label>
            <textarea
              className="form-control"
              id="info"
              rows={3}
              value={info}
              onChange={(e) => setInfo(e.target.value)}
            />
          </div>

          <div className="mb-3 text-center">
            <button type="submit" className="btn btn-secondary px-5">
              Feltöltés
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}