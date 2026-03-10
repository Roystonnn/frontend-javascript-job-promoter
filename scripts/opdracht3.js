const userInput1 = prompt("Je koos marketing. Over welke functie wil je meer weten? Voer een getal tussen 0 en 3 in.")
console.log(userInput1);
console.log("Je koos" + " " + departments.marketing.jobs[userInput1].title + "." + " " + "Een uitdagende rol!" + " " + departments.marketing.jobs[userInput1].description);