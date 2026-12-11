import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Menu from './components/menu';
import Zenekarok from './components/Zenekarok';
import UjZenekar from './components/UjZenekar';

function Kezdolap() {
  return (
    <div className="conAtainer">
      <Menu />
      <div className="start w-100">
        <h1 className="text-left pt-2 pt-lg-5">A rock zene nagy csapatai</h1>
        <p className="page-help text-center px-3">
          Válasszon a lenti gombok közül a zenekarok megtekintéséhez vagy új együttes felvételéhez.
        </p>
        <div className="row">
          <div className="col-12 col-sm-6 text-center">
            <Link className="btn btn-secondary" to="/zenekarok">
              Együttesek adatai
            </Link>
          </div>
          <div className="col-12 col-sm-6 text-center">
            <Link className="btn btn-secondary" to="/hozzaadasEgyuttes">
              Együttesek adatainak feltöltése
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Kezdolap />} />
        <Route path="/zenekarok" element={<Zenekarok />} />
        <Route path="/hozzaadasEgyuttes" element={<UjZenekar />} />
      </Routes>
    </BrowserRouter>
  );
}