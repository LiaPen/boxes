import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import GiftBox from '../components/GiftBox.jsx';
import { getVariant, RIBBONS } from '../data/variants.js';
import { decode, readHashParam, buildAnswerLink, copyText, storageGet, storageSet } from '../lib/codec.js';
import { buildSummary, tiersFor } from '../lib/summary.js';

function hashKey(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return `mos-ciorna-${h}`;
}

function celebrate() {
  const colors = ['#d4af37', '#c0392b', '#f4f1ea', '#2e7d5b'];
  confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors });
  setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0 }, colors }), 250);
  setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1 }, colors }), 400);
}

export default function Boxes() {
  const raw = readHashParam('d');
  const config = useMemo(() => decode(raw), [raw]);
  const key = raw ? hashKey(raw) : 'mos-ciorna';
  const variant = getVariant(config?.v);
  const saved = useMemo(() => storageGet(key, null), [key]);

  const [phase, setPhase] = useState(saved?.sealed ? 'sealed' : 'letter');
  const [answers, setAnswers] = useState(saved?.a || variant.boxes.map(() => ''));
  const [budget, setBudget] = useState(saved?.b ?? -1);
  const [note, setNote] = useState(saved?.n || '');
  const [focused, setFocused] = useState(-1);
  const [sendState, setSendState] = useState('idle'); // idle | sending | sent | error
  const [copied, setCopied] = useState('');
  const [sealedAt, setSealedAt] = useState(saved?.t || 0);

  useEffect(() => {
    document.title = variant.title;
  }, [variant]);

  useEffect(() => {
    if (!config) return;
    storageSet(key, { a: answers, b: budget, n: note, t: sealedAt, sealed: phase === 'sealed' });
  }, [answers, budget, note, phase, key, config, sealedAt]);

  if (!config) {
    return (
      <div className="page center-page">
        <div className="card letter">
          <h1>Linkul pare incomplet 🎄</h1>
          <p>Cutiile Moșului nu au putut fi deschise. Verifică dacă ai copiat linkul întreg (inclusiv tot ce apare după „#”).</p>
          <Link to="/" className="btn btn-primary">Mergi la pagina principală</Link>
        </div>
      </div>
    );
  }

  const filledCount = answers.filter((a) => a.trim()).length;
  const total = variant.boxes.length;
  const tiers = tiersFor(config);
  const answer = { v: variant.id, to: config.to, a: answers, b: budget, n: note, t: sealedAt };
  if (config.b) { answer.cb = 1; if (config.p) answer.p = config.p; }
  if (config.bn) answer.bn = config.bn;
  const summary = buildSummary(answer, config);
  const answerLink = buildAnswerLink(answer);
  const fullText = `${summary}\n\n🔗 Vezi cutiile sigilate: ${answerLink}`;

  function setAnswer(i, val) {
    setAnswers(answers.map((a, j) => (j === i ? val : a)));
  }

  function seal() {
    setSealedAt(Date.now());
    setPhase('sealing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setPhase('sealed');
      celebrate();
    }, 1800);
  }

  async function sendFormspree() {
    setSendState('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${config.fs}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `🎁 Cutiile Moșului au fost sigilate${config.to ? ` – ${config.to}` : ''}`,
          mesaj: summary,
          link_raspuns: answerLink,
        }),
      });
      setSendState(res.ok ? 'sent' : 'error');
    } catch {
      setSendState('error');
    }
  }

  async function doCopy(what, text) {
    const ok = await copyText(text);
    setCopied(ok ? what : '');
    setTimeout(() => setCopied(''), 2200);
  }

  async function shareAnswer() {
    if (navigator.share) {
      try { await navigator.share({ title: 'Cutiile mele sigilate', text: fullText }); } catch { /* anulat */ }
    } else {
      doCopy('link', fullText);
    }
  }

  const greeting = config.to ? `Dragă ${config.to},` : 'Dragul meu / Draga mea,';

  return (
    <div className="page boxes-page">
      {config.demo && (
        <div className="demo-banner">
          Acesta este un demo. <Link to="/creeaza">Creează-ți propriile cutii →</Link>
        </div>
      )}
      {config.bn && <p className="business-name">{config.bn} prezintă</p>}

      {phase === 'letter' && (
        <section className="letter-wrap">
          <div className="envelope-seal" aria-hidden="true">✉️</div>
          <div className="card letter">
            <h1>{variant.title}</h1>
            <p className="greeting">{greeting}</p>
            {config.m.split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
            <p className="signature">Cu drag,<br /><strong>{config.s}</strong></p>
          </div>
          <div className="closed-boxes" aria-hidden="true">
            {variant.boxes.map((b, i) => (
              <GiftBox key={b.title} color={RIBBONS[i]} state="empty" size={56} />
            ))}
          </div>
          <button type="button" className="btn btn-primary btn-lg" onClick={() => setPhase('fill')}>
            Deschide cele {total} cutii 🎁
          </button>
        </section>
      )}

      {phase === 'fill' && (
        <section>
          <div className="fill-head">
            <h1>{variant.title}</h1>
            <p className="muted">Atinge o cutie și scrie ce ți-ai dori să găsești în ea. Poți lăsa oricare goală: va fi o surpriză.</p>
            <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={filledCount}>
              <div className="progress-bar" style={{ width: `${(filledCount / total) * 100}%` }} />
            </div>
            <p className="small gold">{filledCount} din {total} cutii umplute</p>
          </div>

          <div className={`fill-grid count-${total}`}>
            {variant.boxes.map((box, i) => {
              const filled = answers[i].trim().length > 0;
              return (
                <div key={box.title} className={`fill-box ${filled ? 'filled' : ''} ${focused === i ? 'focused' : ''}`}>
                  <div className="fill-box-top">
                    <GiftBox color={RIBBONS[i]} state={filled ? 'filled' : 'empty'} open={focused === i} size={72} />
                    <div>
                      <div className="box-num">Cutia {i + 1} {box.icon}</div>
                      <h3>{box.title}</h3>
                    </div>
                  </div>
                  <p className="box-desc">{box.desc}</p>
                  <textarea
                    value={answers[i]}
                    onChange={(e) => setAnswer(i, e.target.value)}
                    onFocus={() => setFocused(i)}
                    onBlur={() => setFocused(-1)}
                    placeholder={box.hint}
                    rows={3}
                    maxLength={400}
                    aria-label={`Cutia ${i + 1}: ${box.title}`}
                  />
                </div>
              );
            })}
          </div>

          {config.b ? (
            <div className="card budget-pick">
              <h2>Alege dimensiunea cutiei</h2>
              <div className="budget-options">
                <button type="button" className={`budget-card ${budget === -1 ? 'selected' : ''}`} onClick={() => setBudget(-1)}>
                  <span className="budget-name">Surpriză</span>
                  <span className="muted small">alege Moșul</span>
                </button>
                {tiers.map((t, i) => (
                  <button
                    type="button"
                    key={t.name}
                    className={`budget-card ${budget === i ? 'selected' : ''} ${i === 1 ? 'featured' : ''}`}
                    onClick={() => setBudget(i)}
                  >
                    {i === 1 && <span className="badge">Cel mai ales</span>}
                    <span className="budget-name">{t.name}</span>
                    <span className="budget-price">{t.price} lei</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="card note-card">
            <label className="field">
              <span>✉️ Un gând pentru Moș <em className="muted">(opțional)</em></span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={300} placeholder="Mulțumesc, Moșule…" />
            </label>
          </div>

          <div className="seal-row">
            <button type="button" className="btn btn-primary btn-lg" onClick={seal} disabled={filledCount === 0}>
              🔒 Sigilează cutiile
            </button>
            {filledCount === 0 && <p className="muted small">Umple măcar o cutie ca să le poți sigila.</p>}
          </div>
        </section>
      )}

      {phase === 'sealing' && (
        <section className="sealing">
          <div className="sealing-boxes">
            {variant.boxes.map((b, i) => (
              <div key={b.title} className="sealing-box" style={{ animationDelay: `${i * 0.18}s` }}>
                <GiftBox color={RIBBONS[i]} state="sealed" size={80} />
              </div>
            ))}
          </div>
          <p className="gold">Moșul pune sigiliile…</p>
        </section>
      )}

      {phase === 'sealed' && (
        <section className="sealed">
          <div className="sealing-boxes static">
            {variant.boxes.map((b, i) => (
              <GiftBox key={b.title} color={RIBBONS[i]} state="sealed" size={70} />
            ))}
          </div>
          <h1>Cutiile au fost sigilate! ✨</h1>
          <p className="lead">Acum trimite-le Moșului, ca magia să poată începe.</p>

          <div className="card send-card">
            {config.d === 'wa' && config.wa && (
              <>
                <a
                  className="btn btn-whatsapp btn-lg"
                  href={`https://wa.me/${config.wa}?text=${encodeURIComponent(fullText)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Trimite cutiile pe WhatsApp
                </a>
                <p className="muted small">Se deschide WhatsApp cu lista deja scrisă. Tu doar apeși „Trimite”.</p>
              </>
            )}

            {config.d === 'fs' && config.fs && (
              <>
                {sendState !== 'sent' ? (
                  <button type="button" className="btn btn-primary btn-lg" onClick={sendFormspree} disabled={sendState === 'sending'}>
                    {sendState === 'sending' ? 'Se trimite…' : '📮 Trimite-le Moșului'}
                  </button>
                ) : (
                  <p className="success">🎉 Cutiile au ajuns la Moș! Acum nu-ți rămâne decât să aștepți.</p>
                )}
                {sendState === 'error' && (
                  <p className="error">Trimiterea n-a mers. Încearcă din nou sau copiază linkul de mai jos și trimite-l Moșului.</p>
                )}
              </>
            )}

            {(config.d === 'link' || !config.d || sendState === 'error') && (
              <>
                <p>Copiază linkul cutiilor sigilate și trimite-l înapoi celui care ți-a dat linkul (sau unui „spiriduș”).</p>
                <div className="share-row">
                  <button type="button" className="btn btn-primary" onClick={() => doCopy('link', fullText)}>
                    {copied === 'link' ? 'Copiat ✓' : '🔗 Copiază linkul de răspuns'}
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={shareAnswer}>Distribuie…</button>
                </div>
              </>
            )}

            <details className="help">
              <summary>Vezi lista ta</summary>
              <pre className="summary-pre">{summary}</pre>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => doCopy('list', summary)}>
                {copied === 'list' ? 'Copiat ✓' : 'Copiază lista'}
              </button>
            </details>
          </div>

          <div className="share-row">
            <button type="button" className="link-btn" onClick={() => { setPhase('fill'); setSendState('idle'); }}>
              ✏️ Vreau să mai schimb ceva
            </button>
            {config.demo && <a className="link-btn" href={answerLink}>👀 Vezi ce primește Moșul</a>}
          </div>
        </section>
      )}
    </div>
  );
}
