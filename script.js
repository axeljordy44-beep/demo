// Remplace cette date par le jour de votre rencontre
const dateRencontre = new Date("2023-02-14T00:00:00"); 

function updateTimer() {
    const maintenant = new Date();
    const difference = maintenant - dateRencontre;

    const jours = Math.floor(difference / (1000 * 60 * 60 * 24));
    const heures = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const secondes = Math.floor((difference / 1000) % 60);

    document.getElementById("timer").innerHTML = 
        `Mon amour pour toi a commencé il y a : <br> 
        ${jours} jours, ${heures} heures, ${minutes} minutes et ${secondes} secondes`;
}

// Met à jour le compteur chaque seconde
setInterval(updateTimer, 1000);