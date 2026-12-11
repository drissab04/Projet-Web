function chargerPromo2(){
    fetch("promo.json")
        .then(res => res.json())
        .then(promo => afficherPromo2(promo));
}

function afficherPromo2(promo){
    document.getElementById("titrePromo").textContent = "Promo " + promo.nomPromo;

    const dateDebut = document.getElementById("dateDebut");

    if(dateDebut !== null) {
        dateDebut.textContent = new Date(promo.dateDebut).toLocaleDateString("fr-FR"); /* Mettre la date au format local */
        dateDebut.dateTime = promo.dateDebut;
        }
    const dateFin = document.getElementById("dateFin");

    if(dateFin !== null){
        dateFin.textContent = new Date(promo.dateFin).toLocaleDateString("fr-FR"); /* Mettre la date au format local */
        dateFin.dateTime = promo.dateFin;
    }

    const nbApprenants = document.getElementById("nbApprenants");
    if(nbApprenants !== null){
        nbApprenants.textContent = promo.nbApprenants;
    }

    const description = document.getElementById("description");
    if(description !== null){
    promo.description.forEach(texte => {
        const p = document.createElement("p");
        p.textContent = texte;
        description.appendChild(p)
    });
}
}
chargerPromo2();