import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// fulgi generați o singură dată, la încărcarea modulului
const FLAKES = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 12,
  duration: 9 + Math.random() * 10,
  size: 2 + Math.random() * 4,
  opacity: 0.25 + Math.random() * 0.5,
}));

function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {FLAKES.map((f) => (
        <span
          key={f.id}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDelay: `-${f.delay}s`,
            animationDuration: `${f.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const minimal = pathname.startsWith('/cutii');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Snow />
      {!minimal && (
        <header className="site-header">
          <Link to="/" className="brand">
            <span className="brand-mark">🎁</span>
            <span>Moșul Anonim</span>
          </Link>
          <nav>
            <NavLink to="/" end>Acasă</NavLink>
            <NavLink to="/afaceri">Pentru afaceri</NavLink>
            <NavLink to="/creeaza" className="nav-cta">Creează cutiile</NavLink>
          </nav>
        </header>
      )}
      <main className={minimal ? 'main minimal' : 'main'}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>🎁 Cutii de la un Moș Anonim — cadouri alese cu sufletul, nu la întâmplare.</p>
        {!minimal && (
          <p className="muted small">
            Dorințele scrise în cutii nu sunt salvate pe niciun server: ele călătoresc doar în linkul pe care îl trimiți.
          </p>
        )}
      </footer>
    </>
  );
}
