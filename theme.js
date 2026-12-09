const affichageTheme = localStorage.getItem("pref");

if (affichageTheme !== null){
    const pref = JSON.parse(affichageTheme);
    document.body.classList.add(pref.theme);
}else {
    document.body.classList.add("clair");
}