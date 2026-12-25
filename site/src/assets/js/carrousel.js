// Lecteur de carrousel : une image et son texte à la fois. Sans JavaScript, tout reste affiché.
import { un, tous, montrer } from "./outillage.js";
const zone = un("[data-carrousel]");
if (zone) {
  const vues = tous(".diapos > li", zone), segs = tous(".barre > span", zone), pos = un("[data-position]", zone), bTout = un("[data-tout]", zone);
  let i = Math.max(0, vues.findIndex((v) => `#${v.id}` === location.hash)), tout = false;
  const aller = (n, defile) => {
    i = (n + vues.length) % vues.length;
    vues.forEach((v, j) => montrer(v, tout || j === i)); segs.forEach((s, j) => s.classList.toggle("p", tout || j <= i));
    pos.textContent = tout ? `${vues.length} images` : `Image ${i + 1} sur ${vues.length}`;
    zone.classList.toggle("tout", tout); if (defile) zone.scrollIntoView({ block: "nearest" });
  };
  montrer(un("[data-commandes]", zone)); zone.classList.add("actif"); aller(i);
  un("[data-avant]", zone).addEventListener("click", () => aller(i - 1)); un("[data-apres]", zone).addEventListener("click", () => aller(i + 1));
  bTout.addEventListener("click", () => { tout = !tout; bTout.setAttribute("aria-pressed", tout); bTout.textContent = tout ? "Une image à la fois" : "Tout afficher"; aller(i); });
  document.addEventListener("keydown", (e) => { if (tout || e.target.closest("input, textarea, select")) return; if (e.key === "ArrowRight") aller(i + 1); if (e.key === "ArrowLeft") aller(i - 1); });
  let x0 = null, y0 = 0;
  zone.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  zone.addEventListener("touchend", (e) => { if (x0 === null || tout) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) aller(i + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
}
