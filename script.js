// ✏️ Modifie le texte ici
const LETTRE = [
  "Wendy,",
  "Je suis plutôt timide, et les mots sortent mal quand tu es devant moi et souvent j'en tremble. Alors j’ai préféré les écrire.",
  "J’aime ta maturité, ta façon d’être, ton sérieux, mais aussi ta maniere de voir les choses. Avec toi, j’ai envie d’être quelqu’un de meilleur.",
  "what i feel is more than friendship. Tu me plais, sincèrement.",
  "Je ne te demande pas une réponse parfaite. Juste une réponse honnête, quelle qu’elle soit.",
  "Daniel"
];
const REPONSES = {
  oui: "Tu viens de me rendre très heureux. Envoie-moi ta réponse 💜",
  temps: "Prends tout le temps qu’il te faut. Rien ne presse, et je te respecte."
};

const NUMERO = "237620180149"; // 237 = Cameroun
const MESSAGES = {
  oui: "Daniel, j’ai lu ta lettre. J’ai envie qu’on en parle 💜",
  temps: "Daniel, j’ai lu ta lettre. J’ai besoin d’un peu de temps."
};

const $ = id => document.getElementById(id);
$("ouvrir").onclick = () => {
  $("accueil").hidden = true;
  $("lettre").hidden = false;
  LETTRE.forEach((texte, i) => {
    const p = document.createElement("p");
    p.textContent = texte;
    p.className = "ligne" + (i === LETTRE.length - 1 ? " signature" : "");
    $("lettre").appendChild(p);
    setTimeout(() => p.classList.add("vu"), 100 + i * 2200);
  });
  setTimeout(() => $("choix").hidden = false, LETTRE.length * 2200);
};
document.querySelectorAll("[data-r]").forEach(b => b.onclick = () => {
  $("choix").hidden = true;
  $("reponse").textContent = REPONSES[b.dataset.r];
  $("reponse").hidden = false;
  $("wa").href = "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(MESSAGES[b.dataset.r]);
  $("wa").hidden = false;
});
