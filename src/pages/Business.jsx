import { Link } from 'react-router-dom';
import { VARIANTS, BUSINESS_IDS, DEFAULT_TIERS } from '../data/variants.js';
import { encode } from '../lib/codec.js';

function businessDemo(id) {
  const v = VARIANTS[id];
  return `/cutii#d=${encode({
    v: id, to: '', m: v.message, s: 'Un Moș Anonim', d: 'link', b: 1, bn: 'Magazinul tău', demo: 1,
  })}`;
}

const TIER_NOTES = [
  'Un gest mic, dar cu toate cele 5–6 teme atinse.',
  'Echilibrul ideal între atenție și buget.',
  'Varianta „wow”, cu produse vedetă.',
];

const AUDIENCE = [
  ['💑', 'Partenerii indeciși', 'Vor un cadou sigur, fără riscul de a greși gusturile.'],
  ['💌', 'Auto-expeditorii', 'Își completează singuri lista și o trimit partenerului ca indiciu.'],
  ['👨‍👩‍👧', 'Părinți, nași, bunici', 'Evită dublurile la jucării și jocuri pentru copii.'],
  ['🏢', 'Echipe și companii', 'Secret Santa personalizat, într-un buget fix.'],
  ['✈️', 'Diaspora', 'Trimit linkul familiei din țară, iar tu livrezi cutia la ușă.'],
];

export default function Business() {
  return (
    <div className="page">
      <section className="hero hero-small">
        <div className="hero-text">
          <p className="eyebrow">Pentru afaceri locale</p>
          <h1>Clienții își aleg singuri <span className="gold">pachetul cadou perfect.</span></h1>
          <p className="lead">
            Clientul completează cutiile pe telefon, alege un pachet de preț și îți trimite comanda direct pe WhatsApp.
            Tu doar pregătești cutia.
          </p>
          <div className="hero-cta">
            <Link to="/creeaza?mod=afacere" className="btn btn-primary">Creează pagina afacerii tale</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Trei pachete. Mijlocul câștigă.</h2>
        <p className="section-sub">
          Efectul de ancorare: între trei prețuri, varianta din mijloc pare cea mai sigură alegere. Prețurile se pot
          schimba din pagina de creare.
        </p>
        <div className="three-grid tiers">
          {DEFAULT_TIERS.map((t, i) => (
            <div key={t.name} className={`card tier-card ${i === 1 ? 'featured' : ''}`}>
              {i === 1 && <span className="badge">Cel mai ales</span>}
              <h3>{t.name}</h3>
              <div className="price">{t.price} <span>lei</span></div>
              <p>{TIER_NOTES[i]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Teme gata făcute</h2>
        <div className="theme-grid">
          {BUSINESS_IDS.map((id) => {
            const v = VARIANTS[id];
            return (
              <div key={id} className="card theme-card">
                <div className="theme-icons">{v.boxes.slice(0, 3).map((b) => b.icon).join(' ')}</div>
                <h3>{v.name}</h3>
                <p className="muted small">{v.count} cutii · {v.short}</p>
                <div className="card-actions">
                  <Link to={`/creeaza?mod=afacere&v=${id}`} className="btn btn-primary btn-sm">Folosește</Link>
                  <a href={businessDemo(id)} className="btn btn-ghost btn-sm">Demo</a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Cui i se potrivește</h2>
        <div className="audience-grid">
          {AUDIENCE.map(([icon, title, text]) => (
            <div key={title} className="card audience-card">
              <div className="why-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Exemplu de calcul: florărie</h2>
        <div className="card table-card">
          <table className="cost-table">
            <thead>
              <tr><th>Componentă</th><th>Esențial</th><th className="hl">Standard</th><th>Premium</th></tr>
            </thead>
            <tbody>
              <tr><td>Ambalaj (cutie, panglică, bilet)</td><td>12</td><td className="hl">22</td><td>40</td></tr>
              <tr><td>Văzul (flori / plantă)</td><td>20</td><td className="hl">40</td><td>80</td></tr>
              <tr><td>Auzul (felicitare + cod QR)</td><td>2</td><td className="hl">3</td><td>5</td></tr>
              <tr><td>Mirosul (lumânare / parfum)</td><td>8</td><td className="hl">15</td><td>35</td></tr>
              <tr><td>Gustul (ceai / praline)</td><td>6</td><td className="hl">12</td><td>25</td></tr>
              <tr><td>Pipăitul (vas / accesoriu)</td><td>7</td><td className="hl">18</td><td>45</td></tr>
              <tr className="total"><td>Cost total</td><td>55 lei</td><td className="hl">110 lei</td><td>230 lei</td></tr>
              <tr className="total"><td>Preț de vânzare</td><td>149 lei</td><td className="hl">279 lei</td><td>549 lei</td></tr>
              <tr className="profit"><td>Profit brut</td><td>94 lei (63%)</td><td className="hl">169 lei (60,5%)</td><td>319 lei (58%)</td></tr>
            </tbody>
          </table>
          <p className="muted small">Valori orientative, în lei. Costul paginii web: 0 lei.</p>
        </div>
      </section>

      <section className="section">
        <div className="card cta-band">
          <div>
            <h2>Gata în 2 minute</h2>
            <p>Alegi tema, pui numărul de WhatsApp și prețurile, iar pagina ta e gata de distribuit, cu tot cu cod QR pentru casa de marcat.</p>
          </div>
          <Link to="/creeaza?mod=afacere" className="btn btn-primary">Începe acum</Link>
        </div>
      </section>
    </div>
  );
}
