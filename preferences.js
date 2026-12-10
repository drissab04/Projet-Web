
/* Récupérer les choix */

const themeSelection = document.getElementById("theme");
const enregistrer = document.getElementById("btnEnregistrer");


enregistrer.addEventListener("click",() => {
    const pref = {
        theme: themeSelection.value,
        affichage: document.querySelector('input[name="affichage"]:checked').value /* pas possible de créer une const pour ça */
    }
    localStorage.setItem("pref", JSON.stringify(pref));
   
    
})

/* Réafficher les choix */

const choix = localStorage.getItem("pref");

if (choix !== null){
    const pref = JSON.parse(choix)

    themeSelection.value = pref.theme;

    if (pref.affichage === "liste"){
        document.getElementById("listeTable").checked = true;
    } else{
        document.getElementById("prefCarte").checked = true;
    }
}