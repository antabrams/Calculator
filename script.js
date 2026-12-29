// Reference to variables and DOM nodes
let num1 = 0;
const operation = "+";
let num2 = 0;
const display = document.querySelector('#result');
let numberOfClicks = 0;

// Functions for operations
function add(a, b) {
   return a + b;
}


function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(num1, operation, num2) {
    return add(num1, num2)
}

// Appending the numbers to the display when clicked

function updateNumber(input) {
    num1 = input;
}

document.querySelectorAll('.number').forEach(number => {
    number.addEventListener("click", (e) => {
        numberOfClicks++
        if (numberOfClicks === 1) {
            updateNumber(e.target.textContent)
            console.log(num1)
            display.textContent = num1   
        } else {
            num1 += e.target.textContent
            console.log(num1)
            display.textContent = num1
        }
    })
})



