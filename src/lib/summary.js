import { getVariant, DEFAULT_TIERS } from '../data/variants.js';

export function tiersFor(config) {
  return DEFAULT_TIERS.map((t, i) => ({ name: t.name, price: config?.p?.[i] ?? t.price }));
}

export function budgetLabel(config, b) {
  if (b === undefined || b === null || b < 0) return 'Surpriză (alege Moșul)';
  const t = tiersFor(config)[b];
  return t ? `${t.name} (${t.price} lei)` : 'Surpriză (alege Moșul)';
}

// Textul simplu trimis pe WhatsApp / email / copiat
export function buildSummary(answer, config) {
  const v = getVariant(answer.v);
  const lines = [];
  lines.push(`🎁 ${v.title}`);
  if (answer.to) lines.push(`Cutii pentru: ${answer.to}`);
  lines.push('');
  v.boxes.forEach((box, i) => {
    const text = (answer.a?.[i] || '').trim();
    lines.push(`${box.icon} Cutia ${i + 1} – ${box.title}: ${text || '(lăsată surpriză)'}`);
  });
  if (config?.b) {
    lines.push('');
    lines.push(`💰 Pachet ales: ${budgetLabel(config, answer.b)}`);
  }
  if (answer.n?.trim()) {
    lines.push('');
    lines.push(`✉️ Un gând pentru Moș: ${answer.n.trim()}`);
  }
  return lines.join('\n');
}
