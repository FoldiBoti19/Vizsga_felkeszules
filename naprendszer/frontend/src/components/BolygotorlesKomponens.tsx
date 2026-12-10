import React, { useState } from 'react';

interface BolygotorlesKomponensProps {
  onTorol: (nevVagyId: string) => Promise<boolean>;
}

export function BolygotorlesKomponens({ onTorol }: BolygotorlesKomponensProps) {
  const [torlendoNev, setTorlendoNev] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const siker = await onTorol(torlendoNev);
    if (siker) {
      setTorlendoNev('');
    }
  };

  return (
    <section className="py-3">
      <h2 className="mb-4 text-center">Égitest törlése</h2>
      <form onSubmit={handleSubmit} className="row">
        <div className="offset-lg-3 offset-md-2 col-lg-6 col-md-8 col-12">
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Az égitest neve
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              value={torlendoNev}
              onChange={(e) => setTorlendoNev(e.target.value)}
            />
          </div>

          <div className="mb-3 text-center">
            <button id="torol" type="submit" className="btn btn-secondary px-5">
              Törlés
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}