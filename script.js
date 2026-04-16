let score = 0;
let currentIndex = 0;


const texteQuestion = document.getElementById("texte-question");

const btnA = document.getElementById("btnA");
const btnB = document.getElementById("btnB");
const btnC = document.getElementById("btnC");
const listBtn = [btnA, btnB, btnC]


const questions = [
    {
        question: "Quelle est la capitale du Cameroun?",
        reponses: ["Douala", "Kribi", "Yaounde"],
        bonne: 0
    },
    {
        question: "Combien font 2+2?",
        reponses: ["1", "3", "5"],
        bonne: 2
    },
    {
        question: "Quelle est la couleur du ciel",
        reponses: ["blanc", "bleu", "rouge"],
        bonne: 1
    },
    {
        question: "Quelle langage utilise le web",
        reponses: ["Python", "C++", "JavaScript"],
        bonne: 2
    },
];


const questionActuelle = questions[0];

texteQuestion.textContent = questionActuelle.question;

btnA.textContent = questionActuelle.reponses[0];
btnB.textContent = questionActuelle.reponses[1];
btnC.textContent = questionActuelle.reponses[2];

console.log(questions);

const boutons = document.querySelectorAll(".options");

for (let n = 0; n < listBtn.length; n++) {
    console.log(n);
    listBtn[n].addEventListener("click", function () {
         const bonneReponse = questions[currentIndex].bonne;

        if (n === bonneReponse) {
            score++;
            console.log("bonne reponse !");
        } else{
            console.log("Mauvaise reponse !");
        }
        currentIndex++;

        if (currentIndex < questions.length) {
            afficherQuestion();
        }else{
            
        }


    });
    
} 




