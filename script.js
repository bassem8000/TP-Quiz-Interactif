const titre = document.querySelector('#titre');
const texteQuestion = document.querySelector('#texte-question');
const btnA = document.querySelector('#btnA');
const btnB = document.querySelector('#btnB');
const btnC = document.querySelector('#btnC');
const resultat = document.querySelector('#resultat');
const score = document.querySelector('#score');
let scoreActuel = 0;
const rejouer = document.querySelector('#rejouer');
const questions = [
    {
        question: "Quelle est la capitale de la France ?",
        answers: ["Paris", "Lyon", "Marseille"],
        correct: 0,
    },
    {
        question: "quelle est la capital du monde ?",
        answers: ["Mali", "Lyon", "Marseille"],
        correct: 0,
    },
    {
        question: "Qui est l'homme le plus fort du monde ?",
        answers: ["Djola", "Marc", "Bassem"],
        correct: 0,
    },
    {
        question: "Qui va remporter la ligue des champions ?",
        answers: ["bayern", "Lyon", "Paris"],
        correct: 0,
    },
    {
        question: "Quel est l'océan le plus vaste ?",
        answers: ["Atlantique", "Pacifique", "Indien"],
        correct: 1,
    }
    
];
console.log(questions);

let IndexQuestion = 0;
rejouer.style.visibility = 'hidden';



function afficherQuestion() {
    if (IndexQuestion >= questions.length) {
        texteQuestion.textContent = "Quiz terminé !";
        score.textContent = `Votre score final est : ${scoreActuel} / ${questions.length}`;
        btnA.style.visibility = 'hidden';
        btnB.style.visibility = 'hidden';
        btnC.style.visibility = 'hidden';
        rejouer.style.visibility = 'visible';
        
        return;
    }
    const q = questions[IndexQuestion];

    texteQuestion.textContent = q.question;
    btnA.textContent = q.answers[0];
    btnB.textContent = q.answers[1];
    btnC.textContent = q.answers[2];
}

btnA.addEventListener('click', () => verifierReponse(0));
btnB.addEventListener('click', () => verifierReponse(1));
btnC.addEventListener('click', () => verifierReponse(2));


rejouer.addEventListener('click', () => {
    IndexQuestion = 0;
    scoreActuel = 0;
    resultat.textContent = "";
    score.textContent = "";
    btnA.style.visibility = 'visible';
    btnB.style.visibility = 'visible';
    btnC.style.visibility = 'visible';
    rejouer.style.visibility = 'hidden';
    afficherQuestion();
});



function verifierReponse(reponse) {
    const q = questions[IndexQuestion];
    if (reponse === q.correct) {
        scoreActuel++;
        resultat.textContent = "Bonne réponse tu es un peu intelligent";
    } else {
        resultat.textContent = "Mauvaise réponse tu n'as pas de culture générale";
    }
    IndexQuestion++;
    afficherQuestion();

}
afficherQuestion();





