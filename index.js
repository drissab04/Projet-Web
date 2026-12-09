function chargerPromo(){
    fetch("promo.json")
        .then(res => res.json())
        .then(promo => afficherPromo(promo));          
}

function afficherPromo(promo){
    const tabApprenants = document.getElementById("bodyTab");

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
       

        tabApprenants.appendChild(ligne)
    
    });
}

chargerPromo();

