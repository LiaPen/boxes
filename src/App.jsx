import { Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Create from './pages/Create.jsx';
import Boxes from './pages/Boxes.jsx';
import Result from './pages/Result.jsx';
import Business from './pages/Business.jsx';

function NotFound() {
  return (
    <div className="page center-page">
      <div className="card letter">
        <h1>Pagina s-a rătăcit prin zăpadă ❄️</h1>
        <Link to="/" className="btn btn-primary">Înapoi acasă</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/creeaza" element={<Create />} />
        <Route path="/afaceri" element={<Business />} />
        <Route path="/cutii" element={<Boxes />} />
        <Route path="/raspuns" element={<Result />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
