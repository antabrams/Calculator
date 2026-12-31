// Reference to variables and DOM nodes
let num1 = 0;
let operation = "+";
let num2 = 0;
const display = document.querySelector('#result');
let numberOfClicks = 0;
let numberOfClicks2 = 0;
let operatorIsClicked = false;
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
    if (operation === "+") {
        add(num1, num2)
    } else if (operation === "-") {
        subtract(num1, num2)
    } else if (operation === "*") {
        multiply(num1, num2)
    } else {
        divide(num1, num2)
    }
}

function updateNumber1(input) {
    num1 = input;
}

function updateNumber2(input) {
    num2 = input;
}

// Appending the numbers to the display when clicked

document.querySelectorAll('.number').forEach(number => {
    number.addEventListener("click", (e) => {
        numberOfClicks++
        if (numberOfClicks === 1) {
            updateNumber1(e.target.textContent)
            console.log(`Num1: ${num1}`)
            display.textContent = num1
        } else if (operatorIsClicked) {
            numberOfClicks2++;

            if (numberOfClicks2 === 1) {
                updateNumber2(e.target.textContent);
                console.log(`Num2: ${num2}`)
                display.textContent = num2
            } else {
                num2 += e.target.textContent
                console.log(`Num2: ${num2}`)
                display.textContent = num2
            }
        } else {
            num1 += e.target.textContent
            console.log(`Num1: ${num1}`)
            display.textContent = num1
        }
    })
})

// Listener for deletion

document.querySelector('.all-clear').addEventListener("click", () => {
    numberOfClicks = 0;
    numberOfClicks2 = 0;
    display.textContent = 0;
    num1 = 0;
    num2 = 0;
    console.log(`Num1: ${num1}`)
    console.log(`Num2: ${num2}`)
    operatorIsClicked = false
})


document.querySelectorAll('.operation').forEach(operator => {
    operator.addEventListener("click", (e) => {
        operation = e.target.textContent;
        console.log(operation)
        display.textContent = 0
        operatorIsClicked = true;
    })
})