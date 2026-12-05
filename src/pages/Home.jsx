import { Link } from 'react-router-dom';
import GiftBox from '../components/GiftBox.jsx';
import { VARIANTS, PERSONAL_IDS, RIBBONS } from '../data/variants.js';
import { encode } from '../lib/codec.js';

function demoHref(variantId = 'trei') {
  const v = VARIANTS[variantId];
  return `/cutii#d=${encode({ v: variantId, m: v.message, s: 'Un Moș Anonim', d: 'link', demo: 1 })}`;
}

const STEPS = [
  { n: '1', title: 'Alege', text: 'Alegi câte cutii îi trimiți (3, 5 sau 6) și scrii scrisoarea Moșului. Primești un link secret.' },
  { n: '2', title: 'Sigilează', text: 'Persoana dragă deschide linkul, își umple singură cutiile cu dorințe și le sigilează.' },
  { n: '3', title: 'Trimite', text: 'Lista ajunge la tine, iar identitatea ta rămâne un mister. Tu doar îndeplinești magia.' },
];

const WHY_THREE = [
  {
    icon: '🧠',
    title: 'În psihologie și comunicare',
    points: [
      'Memoria pe termen scurt reține fără efort grupuri de trei: două par incomplete, patru cer deja concentrare.',
      'Trei pași sau trei argumente („Veni, vidi, vici”, „Alege, Sigilează, Trimite”) creează ritm și senzația de lucru complet.',
      'Între 3 opțiuni decizia vine mult mai repede decât între 5 sau 6: fără oboseală decizională.',
    ],
  },
  {
    icon: '📜',
    title: 'În povești și simbolistică',
    points: [
      'Orice poveste memorabilă are început, cuprins și încheiere — cutiile recreează acest arc emoțional.',
      'Trup, Minte, Suflet: cele trei planuri ale omului. Un dar care le atinge pe toate pare întreg, chiar dacă e mic.',
      'În basme, trei înseamnă încercare, împlinire și magie: trei dorințe, trei daruri.',
    ],
  },
  {
    icon: '🎨',
    title: 'În design și vânzări',
    points: [
      'Pe un ecran de telefon, trei carduri se așază echilibrat, fără să aglomereze privirea.',
      'Trei pachete de preț fac varianta din mijloc să pară alegerea sigură și echilibrată.',
      'Rezultatul: valoare medie mai mare a comenzii, fără presiune asupra clientului.',
    ],
  },
];

export default function Home() {
  return (
    <div className="page home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Reverse gifting · Cadouri cu suflet</p>
          <h1>
            Anul acesta, nu mai ghici.
            <br />
            <span className="gold">Lasă-i să-și umple singuri cutiile.</span>
          </h1>
          <p className="lead">
            Trimite unei persoane dragi un link secret cu cutii goale, fiecare cu o temă de suflet. Ea scrie ce își
            dorește, le sigilează, iar tu primești lista — păstrându-ți anonimatul de Moș.
          </p>
          <div className="hero-cta">
            <Link to="/creeaza" className="btn btn-primary">Creează cutiile tale</Link>
            <a href={demoHref('trei')} className="btn btn-ghost">Vezi cum arată ✨</a>
          </div>
          <p className="muted small">Gratuit · Fără cont · Fără aplicație de instalat</p>
        </div>
        <div className="hero-boxes" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`hero-box hb-${i}`}>
              <GiftBox color={RIBBONS[i]} state={i === 2 ? 'sealed' : 'filled'} size={i === 1 ? 150 : 120} />
            </div>
          ))}
        </div>
      </section>

      {/* TREI PAȘI */}
      <section className="section">
        <h2 className="section-title">Trei pași. Atât.</h2>
        <div className="three-grid">
          {STEPS.map((s) => (
            <div key={s.n} className="card step-card">
              <div className="step-num">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VARIANTE */}
      <section className="section">
        <h2 className="section-title">Câte cutii îi trimiți?</h2>
        <p className="section-sub">Trei formate, fiecare cu povestea lui.</p>
        <div className="three-grid">
          {PERSONAL_IDS.map((id) => {
            const v = VARIANTS[id];
            return (
              <div key={id} className={`card variant-card ${id === 'trei' ? 'featured' : ''}`}>
                {id === 'trei' && <span className="badge">Regula lui Trei</span>}
                <div className="variant-count">{v.count}</div>
                <h3>{v.name}</h3>
                <p className="gold small">{v.short}</p>
                <p>{v.tagline}</p>
                <ul className="mini-list">
                  {v.boxes.map((b) => (
                    <li key={b.title}><span>{b.icon}</span> {b.title}</li>
                  ))}
                </ul>
                <div className="card-actions">
                  <Link to={`/creeaza?v=${id}`} className="btn btn-primary btn-sm">Alege</Link>
                  <a href={demoHref(id)} className="btn btn-ghost btn-sm">Demo</a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* DE CE TREI */}
      <section className="section why">
        <h2 className="section-title">De ce contează numărul trei?</h2>
        <p className="section-sub">
          <em>Omne trium perfectum</em> — trei este cel mai mic număr care creează un tipar, un echilibru și o poveste
          completă.
        </p>
        <div className="three-grid">
          {WHY_THREE.map((w) => (
            <div key={w.title} className="card why-card">
              <div className="why-icon">{w.icon}</div>
              <h3>{w.title}</h3>
              <ul>
                {w.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFICII */}
      <section className="section">
        <h2 className="section-title">De ce funcționează</h2>
        <div className="two-grid">
          <div className="card">
            <h3>🎁 Pentru cel care primește</h3>
            <ul className="check-list">
              <li><strong>Un moment de introspecție:</strong> își face timp să descopere ce îi aduce cu adevărat bucurie.</li>
              <li><strong>Zero presiune:</strong> temele delicate îi permit să ceară lucruri simple, fără jenă.</li>
              <li><strong>Bucuria anticipării:</strong> umplerea și sigilarea cutiilor sunt deja un mic cadou.</li>
            </ul>
          </div>
          <div className="card">
            <h3>🎅 Pentru Moșul Anonim</h3>
            <ul className="check-list">
              <li><strong>Cadoul perfect, garantat:</strong> ideile vin chiar de la persoana dragă.</li>
              <li><strong>Buget flexibil:</strong> poți îndeplini dorințele în variante accesibile sau memorabile.</li>
              <li><strong>O fereastră spre suflet:</strong> afli ce îi lipsește și ce o face fericită acum.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA BUSINESS */}
      <section className="section">
        <div className="card cta-band">
          <div>
            <h2>Ai o cofetărie, o florărie sau un magazin?</h2>
            <p>Transformă clienții indeciși în comenzi de pachete cadou. Dorințele ajung direct pe WhatsApp-ul tău.</p>
          </div>
          <Link to="/afaceri" className="btn btn-primary">Vezi varianta pentru afaceri</Link>
        </div>
      </section>
    </div>
  );
}
