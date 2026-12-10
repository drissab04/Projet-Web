let listeApprenants = [];
function chargerPromo(){
    fetch("promo.json")
        .then(res => res.json())
        .then(promo => afficherPromo(promo));          
}

function afficherPromo(promo){
    listeApprenants = promo.apprenants;
    const tabApprenants = document.getElementById("bodyTab");
     const cartesDeVisites = document.getElementById("vueCartes")

    promo.apprenants.forEach(apprenants => {
        const ligne = document.createElement("tr")
        const nom = document.createElement("td")
        nom.textContent = apprenants.nom
        ligne.appendChild(nom)

        const prenom = document.createElement("td")
        prenom.textContent = apprenants.prenom
        ligne.appendChild(prenom)

        const ville = document.createElement("td")
        ville.textContent = apprenants.ville
        ligne.appendChild(ville)

        const detail = document.createElement("td");
        const boutonDetail = document.createElement("button");
        boutonDetail.type = "button";
        boutonDetail.textContent = "Détail";
        boutonDetail.setAttribute("data-bs-toggle", "modal");
        boutonDetail.setAttribute("data-bs-target", "#modaleApprenant");
        boutonDetail.dataset.id = apprenants.id;
        detail.appendChild(boutonDetail);
        ligne.appendChild(detail);
       

        tabApprenants.appendChild(ligne)

        const carteDeV = document.createElement("article");
        carteDeV.classList.add("carte")

       const nomCarteDeV = document.createElement("h3");
       nomCarteDeV.textContent = apprenants.nom;

       const prenomCarteDeV = document.createElement("h4");
       prenomCarteDeV.textContent = apprenants.prenom;

       const villeCarteDeV = document.createElement("p");
       villeCarteDeV.textContent = apprenants.ville;

        const detailCarteDeV = document.createElement("button");
       detailCarteDeV.type = "button";
       detailCarteDeV.classList.add("bouttonRetour");
       detailCarteDeV.textContent = "Détail";
       detailCarteDeV.setAttribute("data-bs-toggle", "modal");
       detailCarteDeV.setAttribute("data-bs-target", "#modaleApprenant");
       detailCarteDeV.dataset.id = apprenants.id;

       carteDeV.append(nomCarteDeV, prenomCarteDeV, villeCarteDeV, detailCarteDeV);

        cartesDeVisites.appendChild(carteDeV);
    });
}

function changerAffichage(type){
    const vueClassique = document.getElementById("vueClassique");
    const vueCartes = document.getElementById("vueCartes");

    if (type === "liste"){
        vueClassique.hidden = false;
        vueCartes.hidden = true;
    }else {
        vueClassique.hidden = true;
        vueCartes.hidden = false;
    }
}

document.querySelectorAll('input[name="affichage"]').forEach(radio => {
    radio.addEventListener("change", () => changerAffichage(radio.value));
});

const modeAffichage = localStorage.getItem("pref");

if (modeAffichage !== null){
    const pref = JSON.parse(modeAffichage);
    document.getElementById(pref.affichage).checked = true;


    changerAffichage(pref.affichage);
}
  const modale = document.getElementById("modaleApprenant");

    modale.addEventListener("show.bs.modal", (event) => {
    const bouton = event.relatedTarget;                       
    const id = Number(bouton.dataset.id);                     
    const apprenants = listeApprenants.find(a => a.id === id); 

    document.getElementById("modaleNom").textContent = apprenants.nom;
    document.getElementById("modalePrenom").textContent = apprenants.prenom;
    document.getElementById("modaleVille").textContent = apprenants.ville;
    document.getElementById("modaleAnecdotes").textContent = apprenants.anecdotes;

    const avatar = document.getElementById("modaleAvatar");
    if (apprenants.avatar === "") {
        avatar.src = "images/avatars.png";                 
    } else {
        avatar.src = "images/avatars/" + apprenants.avatar;
    }
    avatar.alt = "Avatar de " + apprenants.prenom;
});  
chargerPromo();

