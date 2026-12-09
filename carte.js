const map = L.map("map").setView([46.6, 2.5], 6);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

function chargerApprenantsCarte(){
    fetch("promo.json")
        .then(res => res.json())
        .then(promo => placerApprenant(promo));
}

function placerApprenant(promo) {
    promo.apprenants.forEach(apprenants => {
        const lat = Number(apprenants.coordonnees.latitude);
        const long = Number(apprenants.coordonnees.longitude);

        L.marker([lat, long])
            .addTo(map)
            .bindPopup(apprenants.nom + " " + apprenants.prenom);
    })
}

chargerApprenantsCarte()