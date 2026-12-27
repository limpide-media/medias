// Codes QR (ISO 18004), mode octets, correction faible ou moyenne, versions 1 à 40.
// Utilisé à la construction (page de l'application) et dans le navigateur (transfert entre appareils). Aucune donnée ne sort.
const ECC = {
  L: [[7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25], 1],
  M: [[10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28], [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49], 0],
};
// Nombre de modules disponibles pour les données et la correction
const modules = (v) => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; };
const capacite = (v, e) => Math.floor(modules(v) / 8) - ECC[e][0][v - 1] * ECC[e][1][v - 1];

// Corps de Galois GF(256)
const mul = (a, b) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((b >>> i) & 1) * a; } return z; };
function diviseur(degre) { const r = Array(degre - 1).fill(0).concat(1); let racine = 1; for (let i = 0; i < degre; i++) { for (let j = 0; j < degre; j++) { r[j] = mul(r[j], racine); if (j + 1 < degre) r[j] ^= r[j + 1]; } racine = mul(racine, 2); } return r; }
function reste(donnees, div) { const r = div.map(() => 0); for (const b of donnees) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => (r[i] ^= mul(c, f))); } return r; }

export function qr(texte, niveau = "M") {
  const octets = [...new TextEncoder().encode(texte)];
  let e = niveau, v = 1;
  const besoin = (n) => Math.ceil((4 + (n < 10 ? 8 : 16) + octets.length * 8) / 8);
  while (v <= 40 && capacite(v, e) < besoin(v)) v++;
  if (v > 40) { if (e === "M") return qr(texte, "L"); throw new RangeError("texte trop long pour un code QR"); }

  // Bits : mode octets, longueur, données, puis remplissage
  const bits = [], ajouter = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
  ajouter(4, 4); ajouter(octets.length, v < 10 ? 8 : 16); octets.forEach((o) => ajouter(o, 8));
  const cap = capacite(v, e) * 8;
  ajouter(0, Math.min(4, cap - bits.length)); ajouter(0, (8 - (bits.length % 8)) % 8);
  for (let p = 0xec; bits.length < cap; p ^= 0xec ^ 0x11) ajouter(p, 8);
  const mots = Array.from({ length: cap / 8 }, (_, i) => bits.slice(i * 8, i * 8 + 8).reduce((s, b) => (s << 1) | b, 0));

  // Blocs et correction d'erreurs, entrelacés
  const nb = ECC[e][1][v - 1], lc = ECC[e][0][v - 1], total = Math.floor(modules(v) / 8), courts = nb - (total % nb), taille = Math.floor(total / nb), div = diviseur(lc), blocs = [];
  for (let i = 0, k = 0; i < nb; i++) { const d = mots.slice(k, k + taille - lc + (i < courts ? 0 : 1)); k += d.length; const c = reste(d, div); if (i < courts) d.push(0); blocs.push(d.concat(c)); }
  const flux = [];
  for (let i = 0; i < blocs[0].length; i++) blocs.forEach((b, j) => { if (i !== taille - lc || j >= courts) flux.push(b[i]); });

  // Motifs fixes
  const n = v * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(false)), fixe = Array.from({ length: n }, () => Array(n).fill(false));
  const poser = (x, y, noir) => { m[y][x] = noir; fixe[y][x] = true; };
  for (let i = 0; i < n; i++) { poser(6, i, i % 2 === 0); poser(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < n && y >= 0 && y < n) poser(x, y, d !== 2 && d !== 4); }
  const pos = v === 1 ? [] : (() => { const k = Math.floor(v / 7) + 2, pas = Math.floor((v * 8 + k * 3 + 5) / (k * 4 - 4)) * 2, r = [6]; for (let p = n - 7; r.length < k; p -= pas) r.splice(1, 0, p); return r; })();
  pos.forEach((y, i) => pos.forEach((x, j) => { if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) poser(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
  const format = (masque) => {
    const d = (ECC[e][2] << 3) | masque; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((d << 10) | r) ^ 0x5412, bit = (i) => ((b >>> i) & 1) !== 0;
    for (let i = 0; i <= 5; i++) poser(8, i, bit(i)); poser(8, 7, bit(6)); poser(8, 8, bit(7)); poser(7, 8, bit(8)); for (let i = 9; i < 15; i++) poser(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) poser(n - 1 - i, 8, bit(i)); for (let i = 8; i < 15; i++) poser(8, n - 15 + i, bit(i)); poser(8, n - 8, true);
  };
  format(0);
  if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const noir = ((b >>> i) & 1) !== 0, x = n - 11 + (i % 3), y = Math.floor(i / 3); poser(x, y, noir); poser(y, x, noir); } }

  // Données en zigzag
  let k = 0;
  for (let droite = n - 1; droite >= 1; droite -= 2) { if (droite === 6) droite = 5; for (let t = 0; t < n; t++) for (let j = 0; j < 2; j++) { const x = droite - j, y = ((droite + 1) & 2) === 0 ? n - 1 - t : t; if (!fixe[y][x] && k < flux.length * 8) { m[y][x] = ((flux[k >>> 3] >>> (7 - (k & 7))) & 1) !== 0; k++; } } }

  // Masque : le moins pénalisant des huit
  const MASQUES = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];
  const appliquer = (f) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fixe[y][x] && f(x, y) === 0) m[y][x] = !m[y][x]; };
  const penalite = () => {
    let s = 0, noirs = 0;
    for (const lire of [(a, b) => m[a][b], (a, b) => m[b][a]]) for (let a = 0; a < n; a++) { let suite = 1, h = ""; for (let b = 0; b < n; b++) { const c = lire(a, b); h += c ? 1 : 0; if (b && c === lire(a, b - 1)) { suite++; if (suite === 5) s += 3; else if (suite > 5) s++; } else suite = 1; } for (const motif of ["10111010000", "00001011101"]) for (let i = h.indexOf(motif); i >= 0; i = h.indexOf(motif, i + 1)) s += 40; }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (m[y][x]) noirs++; if (x + 1 < n && y + 1 < n && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) s += 3; }
    return s + Math.floor(Math.abs((noirs * 20) / (n * n) - 10)) * 10;
  };
  let choix = 0, mini = Infinity;
  MASQUES.forEach((f, i) => { appliquer(f); format(i); const p = penalite(); if (p < mini) { mini = p; choix = i; } appliquer(f); });
  appliquer(MASQUES[choix]); format(choix);
  return m;
}

// Dessin en un seul tracé, avec la marge blanche de quatre modules demandée par la norme
export function qrSvg(texte) {
  const m = qr(texte), n = m.length + 8; let d = "";
  m.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x]) { let l = 1; while (r[x + l]) l++; d += `M${x + 4} ${y + 4}h${l}v1h-${l}z`; x += l; } });
  return `<svg class="code-qr" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><path class="qr-fond" d="M0 0h${n}v${n}H0z"/><path class="qr-noir" d="${d}"/></svg>`;
}
