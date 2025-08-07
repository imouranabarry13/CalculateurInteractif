"use strict";
// Fonction classique pour valider et convertir un input en nombre (utilise coalescence ?? et conversion)
function getNumber(promptMessage) {
    let num;
    while (true) {
        let input = prompt(promptMessage);
        if (input === null) return null; // Permet d'annuler à tout moment
        input = input.trim();
        if (input === "" || isNaN(Number(input))) {
            alert("Veuillez entrer un nombre valide.");
            continue;
        }
        if (deleteIfCancelled(input)){
            break; // Sort de la boucle si l'utilisateur annule
        }
        num = Number(input);
        return num;
    }
}
 // Expression de fonction pour effectuer le calcul basé sur l'opérateur (utilise switch)
const calculate = function(num1, num2, operator){
    switch (operator){
        case '+':
            return num1 + num2;
            break;
        case '-':
            return num1 - num2;
            break;
        case '*':
            return num1 * num2;
            break;
        case '/':
            return num2 !== 0 ? num1 / num2 : 'Division par zero interdite';// Comparaison et conditionnel ?
            break;
        default:
            return 'Opérateur non reconnu';
    }
}
 // Fonction fléchée pour afficher le résultat (utilise alert et opérateurs logiques)
 const showResult = (result) => {
    alert( typeof result === 'number' && !isNaN(result) ? `Le résultat est : ${result}` : `Erreur: ${result}`);
 }
// Fonction principale avec boucle while
function startCalculator() {
    let continueCalc = true;
    while (continueCalc){
        let num1 = getNumber("Entrez le premier nombre : ");
        if(num1 === null){
            alert("Calcul annulé.");
            break; // Sort de la boucle si l'utilisateur annule
        }
        let num2 = getNumber("Entrez le deuxieme nombre : ");
        if(num2 === null){
            alert("Calcul annulé.");
            break; // Sort de la boucle si l'utilisateur annule
        }
        let operator = prompt("Entrez l'operateur (+, -, *, /): ") ?? '+';
        if(operator === null){
            alert("Calcul annulé.");
            break; // Sort de la boucle si l'utilisateur annule
        }
        let result = calculate(num1, num2, operator);
        showResult(result);

        // Boucle for (juste pour démontrer, boucle sur 1 itération ici)
        for(let i = 0; i<1; i++){
            continueCalc = confirm("Voulez-vous effectuer un autre calcul ? (OK pour oui, Annuler pour non)");
            if (!continueCalc) {
                alert("Merci d'avoir utilisé le calculateur !");
            }
        }
    }
    
}
// Fonction principale avec boucle while
function startCalculator() {
    let continueCalc = true;
    while (continueCalc){
        let num1 = getNumber("Entrez le premier nombre : ");
        deleteIfCancelled(input)
        let num2 = getNumber("Entrez le deuxieme nombre : ");
        deleteIfCancelled(input)
        let operator = prompt("Entrez l'operateur (+, -, *, /): ") ?? 'deleteIfCancelled(input)';
        deleteIfCancelled(input)
        let result = calculate(num1, num2, operator);
        showResult(result);

        // Boucle for (juste pour démontrer, boucle sur 1 itération ici)
        for(let i = 0; i<1; i++){
            continueCalc = confirm("Voulez-vous effectuer un autre calcul ? (OK pour oui, Annuler pour non)");
            if (!continueCalc) {
                alert("Merci d'avoir utilisé le calculateur !");
            }
        }
    }
    
}