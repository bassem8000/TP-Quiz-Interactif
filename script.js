const texteQuestion = document.getElementById("texte-question");


const  btnA = document.getElementById("btnA");
const btnB = document.getElementById("btnB");
const btnC = document.getElementById("btnC");

const listBtn = [btnA , btnB , btnC]


const questions = [
    {
        question: "Quelle est la capitale de la France ?",
        answers: ["Paris", "Lyon", "Marseille"],
        correct: 0 
    },
    {
        question: "Quel langage gère la structure d'une page ?",
        answers: ["CSS", "HTML", "JS"],
        correct: 1
    },
    {
        question: "En quelle année est né le Web ?",
        answers: ["1989", "2000", "1975"],
        correct: 0
    },
    {
        question: "Quelle balise utilise-t-on pour un titre principal ?",
        answers: ["<p>", "<div>", "<h1>"],
        correct: 2
    },
    {
        question: "Quel symbole cible un ID en CSS ?",
        answers: [".", "#", "@"],
        correct: 1
    }
];
console.log(listBtn)


const questionActuelle = questions [0];




console.log(questions);
