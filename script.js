'use strict';
const desiredNumber = Math.floor(Math.random() * 20 + 1);
var score_value = Number(document.querySelector('.score').textContent);
var isDone = false;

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