import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import { VARIANTS, PERSONAL_IDS, BUSINESS_IDS, DEFAULT_TIERS } from '../data/variants.js';
import {
  buildBoxesLink, normalizePhone, normalizeFormspree, copyText, storageGet, storageSet,
} from '../lib/codec.js';

const STEP_LABELS = ['Alege cutiile', 'Scrie scrisoarea', 'Primește răspunsul'];

export default function Create() {
  const [params] = useSearchParams();
  const initialMode = params.get('mod') === 'afacere' ? 'afacere' : 'personal';
  const initialV = VARIANTS[params.get('v')] ? params.get('v') : initialMode === 'afacere' ? 'local' : 'trei';

  const [step, setStep] = useState(0);
  const [mode, setMode] = useState(initialMode);
  const [v, setV] = useState(initialV);
  const [to, setTo] = useState('');
  const [message, setMessage] = useState(VARIANTS[initialV].message);
  const [messageEdited, setMessageEdited] = useState(false);
  const [signature, setSignature] = useState('Un Moș Anonim');
  const [delivery, setDelivery] = useState(initialMode === 'afacere' ? 'wa' : 'link');
  const [phone, setPhone] = useState('');
  const [formspree, setFormspree] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [budget, setBudget] = useState(initialMode === 'afacere');
  const [tiers, setTiers] = useState(DEFAULT_TIERS.map((t) => ({ ...t })));
  const [link, setLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [recent, setRecent] = useState(() => storageGet('mos-recente', []));
  const qrRef = useRef(null);

  const variant = VARIANTS[v];
  const ids = mode === 'afacere' ? BUSINESS_IDS : PERSONAL_IDS;

  function chooseVariant(id) {
    setV(id);
    if (!messageEdited) setMessage(VARIANTS[id].message);
  }

  function switchMode(m) {
    setMode(m);
    const nextV = m === 'afacere' ? 'local' : 'trei';
    setV(nextV);
    setMessage(VARIANTS[nextV].message);
    setMessageEdited(false);
    setDelivery(m === 'afacere' ? 'wa' : 'link');
    setBudget(m === 'afacere');
  }

  const config = useMemo(() => {
    const c = { v, m: message.trim(), s: signature.trim() || 'Un Moș Anonim', d: delivery };
    if (to.trim()) c.to = to.trim();
    if (delivery === 'wa') c.wa = normalizePhone(phone);
    if (delivery === 'fs') c.fs = normalizeFormspree(formspree);
    if (mode === 'afacere' && businessName.trim()) c.bn = businessName.trim();
    if (budget) {
      c.b = 1;
      const changed = tiers.some((t, i) => Number(t.price) !== DEFAULT_TIERS[i].price);
      if (changed) c.p = tiers.map((t) => Number(t.price) || 0);
    }
    return c;
  }, [v, message, signature, delivery, to, phone, formspree, mode, businessName, budget, tiers]);

  function validateStep3() {
    if (delivery === 'wa' && normalizePhone(phone).length < 10) return 'Scrie un număr de WhatsApp valid (ex: 0722 123 456).';
    if (delivery === 'fs' && normalizeFormspree(formspree).length < 6) return 'Lipește ID-ul sau linkul formularului Formspree.';
    if (budget && tiers.some((t) => !(Number(t.price) > 0))) return 'Completează toate cele trei prețuri.';
    return '';
  }

  function generate() {
    const err = validateStep3();
    setError(err);
    if (err) return;
    const url = buildBoxesLink(config);
    setLink(url);
    setStep(3);
    const item = { url, v, to: to.trim(), date: new Date().toISOString() };
    const next = [item, ...recent.filter((r) => r.url !== url)].slice(0, 8);
    setRecent(next);
    storageSet('mos-recente', next);
  }

  async function handleCopy() {
    const ok = await copyText(link);
    setCopied(ok);
    setTimeout(() => setCopied(false), 2200);
  }

  const shareText = mode === 'afacere'
    ? `🎁 ${businessName || 'Noi'} vă invită la jocul „Cutiile Moșului Anonim”: completați cutiile, alegeți pachetul și noi pregătim cadoul perfect! ${link}`
    : `🎁 Ai primit ceva de la un Moș Anonim… ${variant.count} cutii goale te așteaptă. Deschide-le aici: ${link}`;

  async function nativeShare() {
    if (navigator.share) {
      try { await navigator.share({ title: variant.title, text: shareText }); } catch { /* anulat */ }
    } else {
      handleCopy();
    }
  }

  function downloadQR() {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'cod-qr-mos-anonim.png';
    a.click();
  }

  return (
    <div className="page create">
      <h1 className="page-title">Creează cutiile Moșului</h1>

      <ol className="stepper">
        {STEP_LABELS.map((label, i) => (
          <li key={label} className={i === step ? 'active' : i < step ? 'done' : ''}>
            <button type="button" onClick={() => i < 3 && setStep(i)} >
              <span className="stepper-num">{i < step ? '✓' : i + 1}</span>
              <span className="stepper-label">{label}</span>
            </button>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <section className="card form-card">
          <div className="segmented">
            <button type="button" className={mode === 'personal' ? 'on' : ''} onClick={() => switchMode('personal')}>
              🎅 Pentru cineva drag
            </button>
            <button type="button" className={mode === 'afacere' ? 'on' : ''} onClick={() => switchMode('afacere')}>
              🏪 Pentru afacerea mea
            </button>
          </div>

          <div className={mode === 'afacere' ? 'choice-grid choice-grid-6' : 'choice-grid'}>
            {ids.map((id) => {
              const opt = VARIANTS[id];
              return (
                <button
                  type="button"
                  key={id}
                  className={`choice ${v === id ? 'selected' : ''}`}
                  onClick={() => chooseVariant(id)}
                >
                  <span className="choice-count">{opt.count}</span>
                  <span className="choice-name">{opt.name}</span>
                  <span className="choice-icons">{opt.boxes.map((b) => b.icon).join(' ')}</span>
                </button>
              );
            })}
          </div>

          <div className="preview-boxes">
            <p className="muted small">Cutiile din „{variant.name}”:</p>
            <ul className="mini-list inline">
              {variant.boxes.map((b, i) => (
                <li key={b.title}><span>{b.icon}</span> {i + 1}. {b.title}</li>
              ))}
            </ul>
          </div>

          <div className="form-actions">
            <span />
            <button type="button" className="btn btn-primary" onClick={() => setStep(1)}>Mai departe →</button>
          </div>
        </section>
      )}

      {step === 1 && (
        <section className="card form-card">
          {mode === 'personal' ? (
            <label className="field">
              <span>Pentru cine sunt cutiile? <em className="muted">(opțional)</em></span>
              <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="ex: Ana" maxLength={40} />
              <small className="muted">Apare în salut: „Dragă Ana,”. Lasă gol pentru un link pe care îl poți trimite oricui.</small>
            </label>
          ) : (
            <label className="field">
              <span>Numele afacerii</span>
              <input value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="ex: Cofetăria Dulce Iarnă" maxLength={50} />
            </label>
          )}

          <label className="field">
            <span>Scrisoarea Moșului</span>
            <textarea
              rows={8}
              value={message}
              onChange={(e) => { setMessage(e.target.value); setMessageEdited(true); }}
              maxLength={1200}
            />
            <small className="muted">
              {message.length}/1200 ·{' '}
              <button type="button" className="link-btn" onClick={() => { setMessageEdited(false); setMessage(variant.message); }}>
                revino la textul original
              </button>
            </small>
          </label>

          <label className="field">
            <span>Semnătura</span>
            <input value={signature} onChange={(e) => setSignature(e.target.value)} maxLength={40} />
          </label>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(0)}>← Înapoi</button>
            <button type="button" className="btn btn-primary" onClick={() => setStep(2)} disabled={!message.trim()}>
              Mai departe →
            </button>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="card form-card">
          <p className="field-label">Cum vrei să primești dorințele sigilate?</p>
          <div className="radio-cards">
            <label className={`radio-card ${delivery === 'link' ? 'on' : ''}`}>
              <input type="radio" name="delivery" checked={delivery === 'link'} onChange={() => setDelivery('link')} />
              <strong>🔗 Link de răspuns</strong>
              <span>Persoana copiază un link cu dorințele și ți-l trimite pe orice canal. Cel mai simplu, fără nicio configurare.</span>
            </label>
            <label className={`radio-card ${delivery === 'wa' ? 'on' : ''}`}>
              <input type="radio" name="delivery" checked={delivery === 'wa'} onChange={() => setDelivery('wa')} />
              <strong>💬 WhatsApp</strong>
              <span>Lista vine direct pe numărul tău. Ideal pentru afaceri (numărul tău va fi vizibil).</span>
            </label>
            <label className={`radio-card ${delivery === 'fs' ? 'on' : ''}`}>
              <input type="radio" name="delivery" checked={delivery === 'fs'} onChange={() => setDelivery('fs')} />
              <strong>🕵️ Email 100% anonim</strong>
              <span>Lista ajunge pe emailul tău prin Formspree (gratuit). Destinatarul nu vede nimic despre tine.</span>
            </label>
          </div>

          {delivery === 'wa' && (
            <label className="field">
              <span>Numărul tău de WhatsApp</span>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0722 123 456" inputMode="tel" />
            </label>
          )}

          {delivery === 'fs' && (
            <div className="field">
              <label>
                <span>ID-ul formularului Formspree</span>
                <input value={formspree} onChange={(e) => setFormspree(e.target.value)} placeholder="ex: xyzabcde sau https://formspree.io/f/xyzabcde" />
              </label>
              <details className="help">
                <summary>Cum obțin ID-ul? (2 minute)</summary>
                <ol>
                  <li>Intră pe <a href="https://formspree.io" target="_blank" rel="noreferrer">formspree.io</a> și fă-ți un cont gratuit cu emailul tău.</li>
                  <li>Apasă „+ New Form”, dă-i un nume (ex: Moșul Anonim) și creează-l.</li>
                  <li>Copiază linkul de tip <code>https://formspree.io/f/xxxxxxx</code> și lipește-l aici.</li>
                </ol>
              </details>
            </div>
          )}

          {delivery === 'link' && mode === 'personal' && (
            <p className="note">
              💡 Vrei să rămâi complet anonim? Roagă destinatarul să trimită linkul de răspuns unui „spiriduș” (un prieten comun), sau alege varianta cu email anonim.
            </p>
          )}

          <label className="toggle">
            <input type="checkbox" checked={budget} onChange={(e) => setBudget(e.target.checked)} />
            <span>Afișează alegerea pachetului de buget (Esențial / Standard / Premium)</span>
          </label>

          {budget && (
            <div className="tiers-edit">
              {tiers.map((t, i) => (
                <label key={t.name} className="field">
                  <span>{t.name}{i === 1 ? ' ⭐' : ''}</span>
                  <div className="input-suffix">
                    <input
                      type="number"
                      min="1"
                      value={t.price}
                      onChange={(e) => setTiers(tiers.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))}
                    />
                    <em>lei</em>
                  </div>
                </label>
              ))}
            </div>
          )}

          {error && <p className="error">{error}</p>}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>← Înapoi</button>
            <button type="button" className="btn btn-primary" onClick={generate}>🎁 Generează linkul secret</button>
          </div>
        </section>
      )}

      {step === 3 && link && (
        <section className="card form-card done-card">
          <h2>Cutiile tale sunt gata! ✨</h2>
          <p>Trimite linkul de mai jos {to ? `pentru ${to}` : mode === 'afacere' ? 'clienților tăi' : 'persoanei dragi'}.</p>

          <div className="link-box">
            <input readOnly value={link} onFocus={(e) => e.target.select()} />
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>{copied ? 'Copiat ✓' : 'Copiază'}</button>
          </div>

          <div className="share-row">
            <a className="btn btn-whatsapp" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noreferrer">
              Trimite pe WhatsApp
            </a>
            <button type="button" className="btn btn-ghost" onClick={nativeShare}>Distribuie…</button>
            <a className="btn btn-ghost" href={link} target="_blank" rel="noreferrer">Previzualizează</a>
          </div>

          <div className="qr-wrap" ref={qrRef}>
            <QRCodeCanvas value={link} size={200} marginSize={2} bgColor="#ffffff" fgColor="#1a2634" />
            <div>
              <p><strong>Cod QR</strong></p>
              <p className="muted small">
                {mode === 'afacere' ? 'Printează-l pe un afiș la casa de marcat sau pune-l pe Instagram.' : 'Poți să-l printezi pe o felicitare.'}
              </p>
              <button type="button" className="btn btn-ghost btn-sm" onClick={downloadQR}>Descarcă QR (PNG)</button>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(2)}>← Modifică</button>
            <button type="button" className="btn btn-ghost" onClick={() => { setStep(0); setLink(''); setTo(''); }}>Creează altele</button>
          </div>
        </section>
      )}

      {recent.length > 0 && step !== 3 && (
        <section className="card recent">
          <h3>Linkurile tale recente</h3>
          <p className="muted small">Salvate doar în acest browser.</p>
          <ul>
            {recent.map((r) => (
              <li key={r.url}>
                <span>{VARIANTS[r.v]?.count} cutii {r.to ? `· pentru ${r.to}` : ''} · {new Date(r.date).toLocaleDateString('ro-RO')}</span>
                <button type="button" className="link-btn" onClick={() => copyText(r.url)}>copiază</button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
