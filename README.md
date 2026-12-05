# 🎁 Cutii de la un Moș Anonim

Aplicație web de *reverse gifting*: trimiți unei persoane dragi un link secret cu cutii goale (3, 5 sau 6), fiecare cu o temă de suflet. Ea își scrie dorințele, sigilează cutiile, iar tu primești lista, fără să-ți dezvălui identitatea.

Făcută cu **React + Vite**. Nu are nevoie de server sau de bază de date: toate datele călătoresc în link (după `#`), deci poate fi găzduită gratuit pe **Vercel**.

## Ce conține

| Pagină | Ce face |
|---|---|
| `/` | Prezentarea: cei 3 pași (Alege · Sigilează · Trimite), cele 3 formate, „De ce contează numărul trei”, beneficii |
| `/afaceri` | Varianta pentru afaceri: 3 pachete de preț (Esențial / Standard / Premium), 6 teme gata făcute, calcul de profit |
| `/creeaza` | Creatorul în 3 pași: alegi cutiile → scrii scrisoarea → alegi cum primești răspunsul. Primești linkul și codul QR |
| `/cutii#d=…` | Pagina destinatarului: scrisoarea Moșului, cutiile de umplut, pachetul de buget, sigilarea cu confetti |
| `/raspuns#r=…` | Pagina pe care o vede Moșul: dorințele pe cutii numerotate, etichete de printat, mesaje rapide pentru clienți |

**Formate:** 3 cutii (Trup, Minte, Suflet), 5 cutii (cele 5 simțuri), 6 cutii de suflet.
**Teme pentru afaceri:** business local, cofetărie, florărie, magazin de muzică, bucătărie, jocuri pentru copii.

**Cum ajung dorințele la Moș (se alege la creare):**
1. **Link de răspuns:** destinatarul copiază un link și ți-l trimite pe orice canal. Nu cere nicio configurare.
2. **WhatsApp:** lista se deschide direct în WhatsApp către numărul tău. E varianta potrivită pentru afaceri.
3. **Email 100% anonim** prin [Formspree](https://formspree.io): îți faci un cont gratuit, creezi un formular și lipești linkul lui în creator.

## Rulare pe calculator

Ai nevoie de [Node.js](https://nodejs.org) (versiunea 20 sau mai nouă).

```bash
npm install
npm run dev
```

Apoi deschide adresa afișată (de obicei http://localhost:5173).

## Publicare: GitHub + Vercel

### 1. Pune codul pe GitHub
1. Intră pe [github.com/new](https://github.com/new) și creează un repository nou (de ex. `cutii-mos-anonim`), **fără** README.
2. În folderul proiectului rulează:
   ```bash
   git init
   git add .
   git commit -m "Prima versiune"
   git branch -M main
   git remote add origin https://github.com/NUMELE-TAU/cutii-mos-anonim.git
   git push -u origin main
   ```
   *(Varianta fără terminal: GitHub Desktop → File → Add local repository → alegi folderul → Publish repository.)*

### 2. Conectează-l la Vercel
1. Intră pe [vercel.com](https://vercel.com) și conectează-te cu contul de GitHub.
2. **Add New… → Project**, alege repository-ul `cutii-mos-anonim` și apasă **Import**.
3. Vercel recunoaște singur Vite (Build: `npm run build`, Output: `dist`). Apasă **Deploy**.
4. În aproximativ un minut primești un link de forma `cutii-mos-anonim.vercel.app`. 🎉

De acum, la fiecare `git push` Vercel publică automat versiunea nouă. Un domeniu propriu (de ex. `mosanonim.ro`) se adaugă din *Project → Settings → Domains*.

> Fișierul `vercel.json` face ca adresele `/creeaza`, `/cutii` etc. să funcționeze și la reîncărcarea paginii.

## Structura proiectului

```
src/
  data/variants.js     ← toate temele, textele cutiilor și prețurile implicite (aici modifici conținutul)
  lib/codec.js         ← codarea datelor în link, WhatsApp, Formspree, copiere
  lib/summary.js       ← textul listei trimise Moșului
  components/          ← cutia desenată (SVG), header, footer, zăpada
  pages/               ← Home, Business, Create, Boxes (destinatar), Result (Moș)
  index.css            ← tot designul (culorile sunt în :root, sus)
```

**Adaugi o temă nouă:** copiezi un bloc din `src/data/variants.js`, îi dai un `id` nou și îl adaugi în `PERSONAL_IDS` sau `BUSINESS_IDS`.

## Confidențialitate
Dorințele nu sunt salvate pe niciun server. Ele există doar în linkurile trimise și în browserul celui care le completează, unde rămân ca ciornă dacă închide pagina.
