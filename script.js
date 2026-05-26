const button = document.querySelector('calculate8tn');
const message = document.querySelector('.message');

function calculateScore(testOne, testTwo,)  {
    const total = (testOne + testTwo)
    return total;
}

function showResult(name,score) {
    const studentName = prompt('What is your name?');
    const firstScore = Number(prompt('Enter first  score?'));
    const secondScore = Number(prompt('Enter second score?'));
   
    const finalcore = calculateScore(firstScore, secondScore);
    showResult(studentName, totalScore);
}  

