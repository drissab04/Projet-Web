function chargerPromo(){
    fetch("promo.json")
        .then(res => res.json())
        .then(promo => afficherPromo(promo));          
}

function afficherPromo(promo){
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

        const detail = document.createElement("td")
        const lienDetail = document.createElement("a")
        lienDetail.href = "detail.html?id=" + apprenants.id;
        lienDetail.textContent = "Détail";
        detail.appendChild(lienDetail);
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

       const detailCarteDeV = document.createElement("a");
       detailCarteDeV.classList.add("bouttonRetour")
       detailCarteDeV.href = "detail.html?id=" + apprenants.id;
       detailCarteDeV.textContent = "Détail";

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
    
chargerPromo();

