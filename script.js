'use strict';
const desiredNumber = Math.floor(Math.random() * 20 + 1);
let score_value = Number(document.querySelector('.score').textContent);
var isDone = false;
let highScore = 0;
document.querySelector('.again').addEventListener('click', function () {
    document.querySelector('.score').textContent = 20;
    score_value = Number(document.querySelector('.score').textContent);
    isDone = false;
    document.querySelector('.message').textContent = 'Start guessing...';
    document.querySelector('body').style.backgroundColor = '#222';
    document.querySelector('.number').textContent = '?'
});

document.querySelector('.check').addEventListener('click', function () {
    if (isDone === false) {
        const number = Number(document.querySelector('.guess').value);
    if (number === undefined)
        document.querySelector('.message').textContent = 'No Number is Entered 😒';
    else {
        if (number > desiredNumber) {
            document.querySelector('.message').textContent = 'Too High 🐘';
            score_value--;
        }
        else if (number == desiredNumber) {
            document.querySelector('.message').textContent = 'Congratulations, YOU WIN 🏆';
            document.querySelector('.number').textContent = desiredNumber;
            isDone = true;
            document.querySelector('body').style.backgroundColor = 'green';
            if (score_value > highScore) {
                highScore = score_value;           
                document.querySelector('.highscore').textContent = highScore;
            }
            return;
        
        }
        else{
            document.querySelector('.message').textContent = 'Too LOW 🤏'
            score_value--;
        }
        
    }
    document.querySelector('.score').textContent = score_value;
    if (score_value <= 0) {document.querySelector('.message').textContent = 'YOU LOST, SADLY';
        isDone = true;
        return;
    }
    }
    
});
