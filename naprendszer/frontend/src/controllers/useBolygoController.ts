import { useCallback, useEffect, useState } from 'react';
import type { Bolygo, BolygoTipus, UjBolygoAdat } from '../models/bolygoModel';
import { bolygoModel } from '../models/bolygoModel';

export function useBolygoController() {
  const [bolygok, setBolygok] = useState<Bolygo[]>([]);
  const [tipusok, setTipusok] = useState<BolygoTipus[]>([]);
  const [toltes, setToltes] = useState<boolean>(false);
  const [hibaUzenet, setHibaUzenet] = useState<string | null>(null);
  const [sikerUzenet, setSikerUzenet] = useState<string | null>(null);

  const frissitAdatok = useCallback(async () => {
    setToltes(true);
    setHibaUzenet(null);
    try {
      const [bolygoLista, tipusLista] = await Promise.all([
        bolygoModel.lekerBolygok(),
        bolygoModel.lekerTipusok().catch(() => []),
      ]);

      const tipusMap = new Map<number, string>();
      tipusLista.forEach((t) => tipusMap.set(t.tipus_id, t.tipus_neve));

      const rendezett = bolygoLista.map((b) => ({
        ...b,
        tipus_neve: tipusMap.get(b.tipus_id) || b.tipus_neve,
      }));

      setBolygok(rendezett);
      setTipusok(tipusLista);
    } catch (err) {
      setHibaUzenet(
        err instanceof Error
          ? err.message
          : 'Nem sikerült kapcsolódni az adatbázishoz/szerverhez.'
      );
    } finally {
      setToltes(false);
    }
  }, []);

  useEffect(() => {
    frissitAdatok();
  }, [frissitAdatok]);

  const rogzitBolygo = async (adat: UjBolygoAdat): Promise<boolean> => {
    setHibaUzenet(null);
    setSikerUzenet(null);
    try {
      await bolygoModel.letrehozBolygo(adat);
      setSikerUzenet('Az új bolygó sikeresen rögzítve lett.');
      await frissitAdatok();
      return true;
    } catch (err) {
      setHibaUzenet(err instanceof Error ? err.message : 'Sikertelen bolygófelvétel.');
      return false;
    }
  };

  const torolBolygoNevVagyIdAlapjan = async (nevVagyId: string): Promise<boolean> => {
    setHibaUzenet(null);
    setSikerUzenet(null);

    const tisztitott = nevVagyId.trim();
    if (!tisztitott) {
      setHibaUzenet('Add meg a törlendő égitest nevét!');
      return false;
    }

    const talalat = bolygok.find(
      (b) =>
        b.neve.toLowerCase() === tisztitott.toLowerCase() ||
        String(b.bolygo_id) === tisztitott
    );

    if (!talalat) {
      setHibaUzenet('Nincs ilyen bolygó az adatbázisban.');
      return false;
    }

    try {
      await bolygoModel.torolBolygoIdAlapjan(talalat.bolygo_id);
      setSikerUzenet(`Sikeresen törölve: ${talalat.neve}`);
      setBolygok((elozo) => elozo.filter((b) => b.bolygo_id !== talalat.bolygo_id));
      return true;
    } catch (err) {
      setHibaUzenet(err instanceof Error ? err.message : 'Sikertelen törlés.');
      return false;
    }
  };

  const szamolOdautazas = (foldTavolsag: number): string => {
    return bolygoModel.szamolUtazasiIdoFenysebesseggel(foldTavolsag);
  };

  return {
    bolygok,
    tipusok,
    toltes,
    hibaUzenet,
    sikerUzenet,
    frissitAdatok,
    rogzitBolygo,
    torolBolygoNevVagyIdAlapjan,
    szamolOdautazas,
  };
}