import { useState } from 'react';
import { Link } from 'react-router-dom';
import GiftBox from '../components/GiftBox.jsx';
import { getVariant, RIBBONS } from '../data/variants.js';
import { decode, readHashParam, copyText } from '../lib/codec.js';
import { buildSummary, budgetLabel } from '../lib/summary.js';

export default function Result() {
  const answer = decode(readHashParam('r'));
  const [copied, setCopied] = useState('');

  if (!answer) {
    return (
      <div className="page center-page">
        <div className="card letter">
          <h1>Nu găsesc cutiile 🎄</h1>
          <p>Linkul de răspuns pare incomplet. Cere-i persoanei să ți-l trimită din nou, întreg.</p>
          <Link to="/" className="btn btn-primary">Pagina principală</Link>
        </div>
      </div>
    );
  }

  const variant = getVariant(answer.v);
  const cfg = { b: answer.cb, p: answer.p };
  const summary = buildSummary(answer, cfg);
  const date = answer.t ? new Date(answer.t).toLocaleString('ro-RO', { dateStyle: 'long', timeStyle: 'short' }) : '';

  const replies = answer.cb
    ? [
        ['Bun venit', `Bună! Ce selecție minunată am primit de la tine! ${answer.bn || 'Echipa noastră'} a înregistrat toate dorințele din cutiile tale. Ai ales: ${budgetLabel(cfg, answer.b)}. Pentru ce dată ai nevoie de livrare?`],
        ['Confirmare și plată', 'Excelent! Am blocat data de [Data] pentru pregătirea cutiei tale. Pentru confirmare, poți achita prin transfer bancar / link de plată: [IBAN/Link]. Te rog să ne lași textul felicitării și adresa de livrare.'],
        ['Revenire după 24h', 'Bună! Revenim cu un mic gând cald legat de lista ta pentru Cutia Moșului Anonim. Mai avem doar câteva locuri disponibile pentru livrările din această săptămână…'],
        ['Livrat', 'Magia s-a împlinit! Cutia personalizată a ajuns la destinație. Îți mulțumim că ne-ai ales să fim complicii tăi anul acesta!'],
      ]
    : [];

  async function doCopy(id, text) {
    const ok = await copyText(text);
    setCopied(ok ? id : '');
    setTimeout(() => setCopied(''), 2000);
  }

  return (
    <div className="page result-page">
      <div className="result-head">
        <p className="eyebrow">Cutii sigilate{date ? ` · ${date}` : ''}</p>
        <h1>{answer.to ? `Cutiile pentru ${answer.to}` : 'Cutiile sigilate'}</h1>
        <p className="muted">{variant.title}</p>
        <div className="share-row no-print">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>🖨️ Printează etichetele</button>
          <button type="button" className="btn btn-ghost" onClick={() => doCopy('list', summary)}>
            {copied === 'list' ? 'Copiat ✓' : 'Copiază lista'}
          </button>
        </div>
      </div>

      <div className={`result-grid count-${variant.boxes.length}`}>
        {variant.boxes.map((box, i) => {
          const text = (answer.a?.[i] || '').trim();
          return (
            <div key={box.title} className={`card result-box ${text ? '' : 'empty'}`}>
              <div className="result-box-top">
                <GiftBox color={RIBBONS[i]} state="sealed" size={56} />
                <div>
                  <div className="box-num">Cutia nr. {i + 1} {box.icon}</div>
                  <h3>{box.title}</h3>
                </div>
              </div>
              <p className="wish">{text || <em className="muted">Lăsată surpriză — alege tu, Moșule!</em>}</p>
            </div>
          );
        })}
      </div>

      {(answer.cb || answer.n) && (
        <div className="two-grid">
          {answer.cb ? (
            <div className="card">
              <h3>💰 Pachet ales</h3>
              <p className="price-inline">{budgetLabel(cfg, answer.b)}</p>
            </div>
          ) : null}
          {answer.n ? (
            <div className="card">
              <h3>✉️ Un gând pentru Moș</h3>
              <p className="wish">{answer.n}</p>
            </div>
          ) : null}
        </div>
      )}

      <div className="card tip no-print">
        <h3>🎅 Sfatul Moșului</h3>
        <p>
          Când oferi cadourile, lipește pe fiecare o etichetă cu numărul cutiei din care face parte. Butonul „Printează
          etichetele” îți dă exact pagina asta, gata de decupat.
        </p>
      </div>

      {replies.length > 0 && (
        <div className="card no-print">
          <h3>💬 Mesaje rapide pentru client</h3>
          <div className="replies">
            {replies.map(([title, text], i) => (
              <div key={title} className="reply">
                <div className="reply-head">
                  <strong>{title}</strong>
                  <button type="button" className="link-btn" onClick={() => doCopy(`r${i}`, text)}>
                    {copied === `r${i}` ? 'copiat ✓' : 'copiază'}
                  </button>
                </div>
                <p className="small">{text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="center no-print">
        <Link to="/creeaza" className="btn btn-ghost">Trimite cutii altcuiva</Link>
      </p>
    </div>
  );
}
