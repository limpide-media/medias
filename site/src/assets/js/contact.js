// Formulaire de contact : prépare un e-mail dans l'application du visiteur. Le site n'envoie et n'enregistre rien.
import { un, tous, montrer } from "./outillage.js";
const form = un("[data-contact]");
if (form?.dataset.contact) {
  const motifs = tous('[name="motif"]', form), page = un("[data-page]", form), message = un("#message"), champPage = un("#page");
  const maj = () => { const m = motifs.find((x) => x.checked); message.placeholder = m.dataset.aide; montrer(page, m.value === "erreur"); };
  const [motif, valeur = ""] = decodeURIComponent(location.hash.slice(1)).split("=");
  const choisi = motifs.find((m) => m.value === motif); if (choisi) choisi.checked = true;
  if (/^\/[a-z0-9/.-]{0,150}$/.test(valeur)) champPage.value = valeur;
  motifs.forEach((m) => m.addEventListener("change", maj)); maj();
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const m = motifs.find((x) => x.checked), nom = m.nextElementSibling.textContent;
    const corps = `${m.value === "erreur" && champPage.value ? `Page : ${champPage.value}\n\n` : ""}${message.value}`;
    location.href = `mailto:${form.dataset.contact}?subject=${encodeURIComponent(`Limpide : ${nom}`)}&body=${encodeURIComponent(corps)}`;
  });
}
