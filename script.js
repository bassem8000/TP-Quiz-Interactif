const questionElement = document.querySelector("#texte-question"); ;
const optionA = document.querySelector("#btnA");
const optionB = document.querySelector("#btnB");
const optionC = document.querySelector("#btnC");
const resultat = document.querySelector("#resultat");
const scoreElement = document.querySelector("#score");
const boutonRestart = document.querySelector("#rejouer");
let indexQuestion = 0;
let score = 0;

const questions = [
{
question: "Quelle est la capitale de la France ?",
answers: ["Paris", "Lyon", "Marseille"],
correct: 0
},



{
question: "Quelle est la capitale de l'Espagne ?",
answers: ["Valence", "Barcelone", "Madrid"],
correct: 2
},    



{
question: "Quelle est la capitale de l'Italie ?",
answers: ["Milan", "Rome", "Naples"],
correct: 1
},



{
question: "Quelle est la capitale de l'Allemagne ?",
answers: ["Berlin", "Munich", "Hambourg"],
correct: 0
},



{
question: "Quelle est la capitale du Royaume-Uni ?",
answers: ["Liverpool", "Manchester", "Londres"],
correct: 2
}    
];

function desactiverBoutons(etat) {
    
    if (etat) {
        boutonRestart.style.visibility = 'visible';
        optionA.style.visibility = 'hidden';
        optionB.style.visibility = 'hidden';
        optionC.style.visibility = 'hidden';
    } else {
        boutonRestart.style.visibility = 'hidden';
        optionA.style.visibility = 'visible';
        optionB.style.visibility = 'visible';
        optionC.style.visibility = 'visible';
    }
    
    optionA.disabled = etat;
    optionB.disabled = etat;
    optionC.disabled = etat;
    boutonRestart.disabled = !etat;
}


optionA.addEventListener("click", () => verifierReponse(0));
optionB.addEventListener("click", () => verifierReponse(1));
optionC.addEventListener("click", () => verifierReponse(2));

boutonRestart.addEventListener("click", () => {
    indexQuestion = 0;
    score = 0;
    desactiverBoutons(false);
    resultat.textContent = "";
    scoreElement.textContent = "";
    loadQuestion(indexQuestion);
});



function loadQuestion(index) {
    if (index >= questions.length) {
        questionElement.textContent = "Quiz terminé !";
        desactiverBoutons(true);
        scoreElement.textContent = "Votre score : " + score + "/" + questions.length;
    }
    else {
    const question = questions[index];
    questionElement.textContent = question.question;
    optionA.textContent = question.answers[0];
    optionB.textContent = question.answers[1];
    optionC.textContent = question.answers[2];
    }
}

function verifierReponse(index) {
    const reponse = questions[indexQuestion].correct;
    if (index === reponse) {
        resultat.textContent = "Bonne réponse !";
        score += 1;
    } else {
        resultat.textContent = "Mauvaise réponse !";
    }
    indexQuestion+=1;
    loadQuestion(indexQuestion);
}

loadQuestion(indexQuestion);