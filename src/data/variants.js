// Toate variantele de cutii. Fiecare variantă are un id scurt (folosit în link),
// un mesaj implicit al Moșului și lista de cutii (titlu, descriere, idei, iconiță).

const MESAJ_SUFLET = `Anul acesta, magia nu vine dintr-un sac plin cu lucruri alese la întâmplare, ci din ceea ce îți atinge ție inima. Sunt un Moș care îți știe zâmbetul, dar care vrea să îți asculte dorințele.

Îți las aici șase cutii goale. Nu au preț și nu au etichetă. Umple-le cu gânduri, amintiri, mici bucurii sau lucruri de suflet pe care ți le dorești cu adevărat. Când le vei sigila, magia va începe.`;

const MESAJ_TREI = `Îți las doar trei cutii goale — câte una pentru Trup, Minte și Suflet. Umple-le cu trei mici bucurii pe care ți le dorești cu adevărat. Când le vei sigila, magia va începe.`;

const MESAJ_SIMTURI = `Cele mai frumoase amintiri nu se măsoară în obiecte, ci în felul în care ne fac să simțim. Anul acesta, sunt un Moș anonim care vrea să îți bucure fiecare simț.

Îți las aici cinci cutii goale — câte una pentru văz, auz, miros, gust și atingere. Umple-le cu micile detalii care îți aduc liniște, bucurie și emoție. Când le vei sigila, magia va prinde formă.`;

export const VARIANTS = {
  trei: {
    id: 'trei',
    count: 3,
    group: 'personal',
    name: 'Trei Cutii: Trup, Minte, Suflet',
    short: 'Trup · Minte · Suflet',
    tagline: 'Se completează în sub un minut. Ideală pentru Secret Santa și bugete mici.',
    title: 'Trei Cutii de la un Moș Anonim',
    message: MESAJ_TREI,
    boxes: [
      { icon: '🌿', title: 'Pentru Trup', desc: 'Un mic răsfăț pentru corp: confort, căldură, odihnă.', hint: 'ex: o pătură pufoasă, un masaj, șosete de lână…' },
      { icon: '📖', title: 'Pentru Minte', desc: 'Liniște sau inspirație: ceva care te hrănește pe dinăuntru.', hint: 'ex: o carte, un curs, un puzzle, un album…' },
      { icon: '💛', title: 'Pentru Suflet', desc: 'O amintire sau o experiență care îți încălzește inima.', hint: 'ex: o plimbare, o scrisoare, timp împreună…' },
    ],
  },
  simturi: {
    id: 'simturi',
    count: 5,
    group: 'personal',
    name: 'Cinci Cutii: Cele Cinci Simțuri',
    short: 'Văz · Auz · Miros · Gust · Atingere',
    tagline: 'O experiență senzorială completă, cu o structură ușor de ținut minte.',
    title: 'Cinci Cutii pentru Cele Cinci Simțuri',
    message: MESAJ_SIMTURI,
    boxes: [
      { icon: '👁️', title: 'Văzul', desc: 'Ceva frumos de privit.', hint: 'ex: o carte ilustrată, o fotografie înrămată, o plantă…' },
      { icon: '🎵', title: 'Auzul', desc: 'Ceva plăcut de ascultat.', hint: 'ex: un vinil, un playlist, o cutie muzicală…' },
      { icon: '🌸', title: 'Mirosul', desc: 'O aromă de suflet.', hint: 'ex: o lumânare parfumată, flori, boabe de cafea…' },
      { icon: '🍯', title: 'Gustul', desc: 'Un răsfăț delicios.', hint: 'ex: ciocolată artizanală, ceai, miere aromată…' },
      { icon: '🧣', title: 'Pipăitul', desc: 'O atingere caldă.', hint: 'ex: un fular moale, o pătură, ceramică texturată…' },
    ],
  },
  suflet: {
    id: 'suflet',
    count: 6,
    group: 'personal',
    name: 'Șase Cutii de Suflet',
    short: 'Varianta clasică, completă',
    tagline: 'Include și cutia liberă „Dorința secretă”. Se așază simetric 2×3.',
    title: 'Șase Cutii de la un Moș Anonim',
    message: MESAJ_SUFLET,
    boxes: [
      { icon: '🕯️', title: 'O liniște', desc: 'Ceva care să îți aducă pace într-o zi agitată.', hint: 'ex: o carte, un ceai bun, o lumânare, o muzică anume…' },
      { icon: '📷', title: 'O amintire', desc: 'Un obiect sau o fotografie dintr-un moment drag.', hint: 'ex: o ramă foto, un loc unde ai fost fericit(ă)…' },
      { icon: '🎭', title: 'O experiență', desc: 'Ceva de trăit, nu de pus pe raft.', hint: 'ex: un bilet la teatru, o cafea într-un loc nou…' },
      { icon: '🍫', title: 'Un mic răsfăț', desc: 'O bucurie pe care ți-o refuzi de obicei.', hint: 'ex: praline, o cosmetică preferată, flori…' },
      { icon: '💌', title: 'Ceva cu suflet', desc: 'Un lucru simplu, făcut de mână, cu semnătură personală.', hint: 'ex: o scrisoare, ceva lucrat manual…' },
      { icon: '✨', title: 'Dorința secretă', desc: 'Orice altceva îți trece prin minte acum, fără nicio regulă.', hint: 'Scrie liber…' },
    ],
  },

  // ——— Adaptări pentru afaceri locale ———
  local: {
    id: 'local',
    count: 6,
    group: 'business',
    name: 'Business local (universal)',
    short: 'Pentru orice magazin sau locație',
    title: 'Șase Cutii de la un Moș Anonim',
    message: MESAJ_SUFLET,
    boxes: [
      { icon: '🕯️', title: 'O liniște', desc: 'Un produs care relaxează.', hint: 'ex: ceai artizanal, lumânare parfumată, o carte…' },
      { icon: '📷', title: 'O amintire', desc: 'Ceva personalizat.', hint: 'ex: ramă foto, felicitare scrisă de mână, obiect gravat…' },
      { icon: '🎟️', title: 'O experiență', desc: 'Un voucher în locație.', hint: 'ex: degustare, masaj, cină în doi, atelier…' },
      { icon: '🎀', title: 'Un mic răsfăț', desc: 'Un produs vedetă.', hint: 'ex: praline, buchet de flori, un produs cosmetic…' },
      { icon: '🧶', title: 'Ceva cu suflet', desc: 'Un produs lucrat manual de artizani locali.', hint: 'Ce ți-ar plăcea lucrat de mână?' },
      { icon: '✨', title: 'Dorința secretă', desc: 'Orice alt produs din magazin pe care ți-l dorești.', hint: 'Scrie liber…' },
    ],
  },
  cofetarie: {
    id: 'cofetarie',
    count: 6,
    group: 'business',
    name: 'Cofetărie artizanală',
    short: '6 emoții dulci',
    title: 'Șase Cutii Dulci de la un Moș Anonim',
    message: `Anul acesta, nu-ți las o cutie standard de bomboane. Îți las șase cutii goale, câte una pentru fiecare emoție dulce. Spune-mi ce aromă te alintă, ce desert te duce înapoi în timp și ce răsfăț îți dorești. Când le vei sigila, cofetarul Moșului se apucă de treabă.`,
    boxes: [
      { icon: '🥐', title: 'O liniște', desc: 'Un desert clasic, reconfortant.', hint: 'ex: cozonac pufos, tartă cu mere și scorțișoară…' },
      { icon: '🍓', title: 'O amintire', desc: 'Aroma ta preferată.', hint: 'ex: vanilie, fistic, zmeură, ciocolată neagră…' },
      { icon: '☕', title: 'O experiență', desc: 'Ceva fin de savurat alături de cafea.', hint: 'ex: ecler, macaron, choux craquelin…' },
      { icon: '🍫', title: 'Un mic răsfăț', desc: 'Desertul decadent.', hint: 'ex: mousse de ciocolată, brownie cu caramel sărat…' },
      { icon: '🍪', title: 'Ceva cu suflet', desc: 'Turtă dulce decorată manual sau o pralină-inimă.', hint: 'Ce să scrie pe biletul de mână?' },
      { icon: '✨', title: 'Dorința secretă', desc: 'Surpriza cofetarului, după textura dorită.', hint: 'ex: crocant, cremos, acrișor…' },
    ],
  },
  florarie: {
    id: 'florarie',
    count: 5,
    group: 'business',
    name: 'Florărie (cele 5 simțuri)',
    short: 'Flori pentru fiecare simț',
    title: 'Cinci Cutii Florale pentru Cele Cinci Simțuri',
    message: `Florile spun povești fără cuvinte, atunci când ating fiecare simț. Îți las aici cinci cutii goale — câte una pentru văz, auz, miros, gust și atingere. Umple-le cu ce îți place, iar Moșul va transforma totul într-un buchet de emoții.`,
    boxes: [
      { icon: '🌷', title: 'Văzul', desc: 'Florile și culorile tale preferate.', hint: 'ex: bujori roz pal, eucalipt, floarea-soarelui…' },
      { icon: '🎶', title: 'Auzul', desc: 'Un gând pe felicitare sau o melodie dedicată (cod QR).', hint: 'Ce melodie ți-ar plăcea?' },
      { icon: '💐', title: 'Mirosul', desc: 'Flori parfumate sau o lumânare florală.', hint: 'ex: frezii, lavandă, ceară de soia…' },
      { icon: '🍵', title: 'Gustul', desc: 'Ceai cu petale, praline fine sau miere.', hint: 'ex: ceai de trandafir, miere cu lavandă…' },
      { icon: '🏺', title: 'Pipăitul', desc: 'Vază texturată, panglică de catifea, flori uscate.', hint: 'Ce textură îți place?' },
    ],
  },
  muzica: {
    id: 'muzica',
    count: 6,
    group: 'business',
    name: 'Magazin de muzică',
    short: 'Pentru muzicieni și melomani',
    title: 'Șase Cutii Muzicale de la un Moș Anonim',
    message: `Fiecare om are o coloană sonoră. Îți las aici șase cutii goale: spune-mi ce te liniștește, ce îți amintește de primele acorduri și ce piesă de echipament visezi. Când le vei sigila, muzica începe.`,
    boxes: [
      { icon: '🎧', title: 'O liniște', desc: 'Ceva de ascultat seara.', hint: 'ex: un vinil, căști confortabile, o kalimba…' },
      { icon: '📀', title: 'O amintire', desc: 'Un album clasic sau o biografie.', hint: 'ex: un album, un poster de colecție…' },
      { icon: '🎸', title: 'O experiență', desc: 'O oră de probă la un instrument nou.', hint: 'ex: lecție de pian, un accesoriu de scenă…' },
      { icon: '🎼', title: 'Un mic răsfăț', desc: 'Consumabile exact pe specificații.', hint: 'ex: corzi (ce calibru?), pene, bețe de tobe…' },
      { icon: '🪵', title: 'Ceva cu suflet', desc: 'O curea cu design aparte, stativ din lemn, tricou.', hint: 'Trupa ta preferată?' },
      { icon: '✨', title: 'Dorința secretă', desc: 'Piesa de rezistență.', hint: 'ex: pedală de efecte, microfon, pick-up…' },
    ],
  },
  bucatarie: {
    id: 'bucatarie',
    count: 6,
    group: 'business',
    name: 'Bucătărie și gastronomie',
    short: 'Pentru cei care gătesc cu drag',
    title: 'Șase Cutii Gustoase de la un Moș Anonim',
    message: `Cele mai bune amintiri se fac în jurul mesei. Îți las aici șase cutii goale pentru bucătăria ta: ritualuri, gusturi de acasă și unelte de nădejde. Umple-le, sigilează-le, iar Moșul se ocupă de rest.`,
    boxes: [
      { icon: '☕', title: 'O liniște', desc: 'Ritualul de dimineață sau de seară.', hint: 'ex: cană lucrată manual, ceai vrac, ibric…' },
      { icon: '🥧', title: 'O amintire', desc: 'Gustul de acasă.', hint: 'ex: formă de cozonac, sucitor, carte de bucate…' },
      { icon: '🍝', title: 'O experiență', desc: 'Ceva nou de gătit.', hint: 'ex: set paste proaspete, piatră de pizza, sushi…' },
      { icon: '🫒', title: 'Un mic răsfăț', desc: 'Ingrediente fine.', hint: 'ex: ulei de măsline, sare afumată, vanilie…' },
      { icon: '🍽️', title: 'Ceva cu suflet', desc: 'Pentru masa în familie.', hint: 'ex: tocător din măslin, boluri pictate…' },
      { icon: '✨', title: 'Dorința secretă', desc: 'Ajutorul de nădejde.', hint: 'ex: cuțit de bucătar, oală din fontă…' },
    ],
  },
  jocuri: {
    id: 'jocuri',
    count: 6,
    group: 'business',
    name: 'Jocuri pentru copii (3+ ani)',
    short: 'Fără dubluri la jucării',
    title: 'Șase Cutii de Joacă de la un Moș Anonim',
    message: `Dragă familie, Moșul vrea să aducă exact jocurile care vor fi iubite. Îți las șase cutii goale — completați-le împreună cu cel mic, iar Moșul va ști precis ce să aducă.`,
    boxes: [
      { icon: '🧩', title: 'O liniște', desc: 'Jocuri de concentrare și răbdare.', hint: 'ex: puzzle din lemn, potrivirea culorilor…' },
      { icon: '📚', title: 'O amintire', desc: 'Primele povești.', hint: 'ex: joc cu basme, cărți cu ilustrații mari…' },
      { icon: '🎲', title: 'O experiență', desc: 'De jucat în familie.', hint: 'ex: joc cooperativ, primul joc pe tablă…' },
      { icon: '🧲', title: 'Un mic răsfăț', desc: 'Mânuțe dibace.', hint: 'ex: pescuit magnetic, mărgele mari, turnuri…' },
      { icon: '🎭', title: 'Ceva cu suflet', desc: 'Imaginație și roluri.', hint: 'ex: marionete, teatru de umbre…' },
      { icon: '✨', title: 'Dorința secretă', desc: 'Tematica preferată.', hint: 'ex: dinozauri, mașinuțe, spațiu, prințese…' },
    ],
  },
};

export const PERSONAL_IDS = ['trei', 'simturi', 'suflet'];
export const BUSINESS_IDS = ['local', 'cofetarie', 'florarie', 'muzica', 'bucatarie', 'jocuri'];

export const DEFAULT_TIERS = [
  { name: 'Esențial', price: 149 },
  { name: 'Standard', price: 279 },
  { name: 'Premium', price: 549 },
];

// Culorile funditelor, pe rând
export const RIBBONS = ['#c0392b', '#d4af37', '#2e7d5b', '#8e44ad', '#c0392b', '#d4af37'];

export function getVariant(id) {
  return VARIANTS[id] || VARIANTS.suflet;
}
