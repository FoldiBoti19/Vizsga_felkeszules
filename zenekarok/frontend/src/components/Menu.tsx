import { NavLink } from 'react-router-dom';

export default function Menu() {
  return (
    <nav className="navbar navbar-expand-md navbar-light">
      <ul className="navbar-nav flex-row justify-content-center mx-auto gap-3">
        <li className="nav-item">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Kezdőoldal
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/zenekarok" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            A rock zene nagy csapatai
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/hozzaadasEgyuttes" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Együttes feltöltése
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}