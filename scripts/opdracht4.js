console.log(userInput + " " + "is een leuke afdeling om te werken." + " " + "Er werken op dit moment" + " " + departments[userInput].numberOfEmployees + " " + "medewerkers.");

const userInput1 = prompt("Je koos" + " " + userInput + "." + " " + "Over welke functie wil je meer weten? Voer een getal in tussen 0 en 3 in." + " " + "0:" + " " + departments[userInput].jobs[0].title + "," + " " + "1:" + " " + departments[userInput].jobs[1].title + "," + " " + "2:" + " " + departments[userInput].jobs[2].title + "," + " " + "3:" + " " + departments[userInput].jobs[3].title);

if (departments[userInput].jobs[userInput1] === undefined) {
    console.error("Ongeldige keuze");
}

console.log("Je koos" + " " + departments[userInput].jobs[userInput1].title + "." + " " + "Een uitdagende rol!" + " " + departments[userInput].jobs[userInput1].description);