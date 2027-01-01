// Reference to variables and DOM nodes
let num1 = 0;
let operation = "+";
let num2 = 0;
let answer = 0;
const display = document.querySelector('#result');
const dotButton = document.querySelector('.dot')

// These variables are so that the display and numbers arent werid and are the values the user wants
let numberOfClicks = 0;
let numberOfClicks2 = 0;
let operatorIsClicked = false;
let isReadyForNextNumber = true;


//
let isAnswered = false;

// Functions for operations
function add(a, b) {
    let answer = a + b;
    let stringAnswer = String(answer)
    if (stringAnswer.includes('.')) {
        let numberAnswer = Number(stringAnswer)
        return numberAnswer.toFixed(2)
    } else {
        return answer
    }
}


function subtract(a, b) {
    let answer = a - b;
    let stringAnswer = String(answer)
    if (stringAnswer.includes('.')) {
        let numberAnswer = Number(stringAnswer)
        return numberAnswer.toFixed(2)
    } else {
        return answer
    }
}

function multiply(a, b) {
    let answer = a * b;
    let stringAnswer = String(answer)
    if (stringAnswer.includes('.')) {
        let numberAnswer = Number(stringAnswer)
        return numberAnswer.toFixed(2)
    } else {
        return answer
    }
}

function divide(a, b) {
    let answer = a / b;
    let stringAnswer = String(answer)
    if (stringAnswer.includes('.')) {
        let numberAnswer = Number(stringAnswer)
        return numberAnswer.toFixed(2)
    } else {
        return answer
    }
}

function runCodeWithAddFunction(obj) {
    return Function("add", `"use strict";return (${obj});`)(add);
}


function runCodeWithSubtractButton(obj) {
    return Function("subtract", `"use strict";return (${obj});`)(subtract);
}

function runCodeWithMultiplyFunction(obj) {
    return Function("multiply", `"use strict";return (${obj});`)(multiply);
}


function runCodeWithDivideFunction(obj) {
    return Function("divide", `"use strict";return (${obj});`)(divide);
}

// Deals with operation whenever the user hits the equal button or has an calculation and wishes to futher use the operations

function operate(num1, operation, num2) {
    if (operation === "+") {
        display.textContent = runCodeWithAddFunction(`add(${num1}, ${num2})`);
        answer = runCodeWithAddFunction(`add(${num1}, ${num2})`);
    } else if (operation === "-") {
        display.textContent = runCodeWithSubtractButton(`subtract(${num1}, ${num2})`);
        answer = runCodeWithSubtractButton(`subtract(${num1}, ${num2})`);
    } else if (operation === "*") {
        display.textContent = runCodeWithMultiplyFunction(`multiply(${num1}, ${num2})`);
        answer = runCodeWithMultiplyFunction(`multiply(${num1}, ${num2})`);
    } else {
        display.textContent = runCodeWithDivideFunction(`divide(${num1}, ${num2})`);
        answer = runCodeWithDivideFunction(`divide(${num1}, ${num2})`);
    }
}

// Updates the first number so it doesnt have a 0 before the value
function updateNumber1(input) {
    num1 = input;
}

// Updates the second number so it doesnt have a 0 before the value
function updateNumber2(input) {
    num2 = input;
}

// Appending the numbers to the display when clicked

document.querySelectorAll('.number').forEach(number => {
    number.addEventListener("click", (e) => {
        numberOfClicks++;
        if (numberOfClicks === 1) {
            updateNumber1(e.target.textContent);
            console.log(`Num1: ${num1}`);
            display.textContent = num1;
        } else if (operatorIsClicked) {
            numberOfClicks2++;

            if (numberOfClicks2 === 1 || isAnswered) {
                dotButton.removeAttribute('disabled')
                updateNumber2(e.target.textContent);
                console.log(`Num2: ${num2}`);
                console.log(`Num1: ${num1}`)
                display.textContent = num2;
                isReadyForNextNumber = true;
                isAnswered = false;
            } else {
                if (num2 === "0") {
                    updateNumber2("0");
                } else {
                    num2 += e.target.textContent;
                    console.log(`Num2: ${num2}`);
                    display.textContent = num2;
                    isReadyForNextNumber = true;
                }
            }
        } else {
            if (num1 === "0") {
                updateNumber1("0")
                // num1 = 0;
                // numberOfClicks = 0;
            } else {
                num1 += e.target.textContent;
                console.log(`Num1: ${num1}`);
                display.textContent = num1;
            }
        }
    })
})
// Clears everything when clicked, user gets a fresh start

document.querySelector('.all-clear').addEventListener("click", () => {
    numberOfClicks = 0;
    numberOfClicks2 = 0;
    display.textContent = 0;
    num1 = 0;
    num2 = 0;
    console.log(`Num1: ${num1}`);
    console.log(`Num2: ${num2}`);
    operatorIsClicked = false;
    dotButton.removeAttribute('disabled')
})


// Updates the operation variable when clicked

document.querySelectorAll('.operation').forEach(operator => {
        operator.addEventListener("click", (e) => {
            // Evaulates a single pair of numbers at a time
            if (num1 !== 0 && num2 !== 0 && answer === 0) {
                operate(num1, operation, num2)
                display.textContent = answer
                num1 = answer;
                console.log(`Num1: ${num1}`)
                num2 = 0;
                console.log(`Num2: ${num2}`)
                answer = 0;
                numberOfClicks2 = 0;
                operation = e.target.textContent;
            } else {
                operation = e.target.textContent;
                console.log(operation);
                display.textContent = 0;
                operatorIsClicked = true;
                isReadyForNextNumber = false;
            }

        })
    }
)

// Calculates and adds the result when clicked, 

document.querySelector('.equals').addEventListener("click", () => {
    if (num1 === "0" && num2 === "0" && operation === "/") {
        alert('You cannot divide by 0, please try again');
        num1 = 0;
        num2 = 0;
        operation = "+"
        operatorIsClicked = false;
        numberOfClicks2 = 0;
        numberOfClicks = 0;

    } else if (num2 === "0" && operation === "/") {
        alert("Anything you divide by 0 will result in infinity, please try again");
        num1 = 0;
        num2 = 0;
        operation = "+"
        operatorIsClicked = false;
        numberOfClicks2 = 0;
        numberOfClicks = 0;

    } else if (num2 === 0) {
        display.textContent = num1;
    }
     else {
        operate(num1, operation, num2);
        num1 = 0;
        answer = 0;
        num2 = 0;
        numberOfClicks2 = 0;
        numberOfClicks = 0;
        console.log(`Num1: ${num1}`)
        console.log(`Num2: ${num2}`)
        console.log(`Answer: ${answer}`)
        isAnswered = true
    }
})

// Appends a dot to existing number

dotButton.addEventListener("click", () => {
    if (!operatorIsClicked) {
        num1 += "."
        dotButton.setAttribute("disabled", '')
        console.log(`Num1: ${num1}`)
    } else {
        num2 += "."
        dotButton.removeAttribute('disabled')
    }
})

// Removes the last number from the whole number

document.querySelector('.backspace').addEventListener("click", () => {
    if (num2 === 0) {
            let newNum1 = num1.split('')
            newNum1.pop()
            let newNumber1 = newNum1.join('');
            if (newNumber1 == '') {
                numberOfClicks = 0;
                newNumber1 = '0';
                num1 = newNumber1
                display.textContent = num1;
                console.log(`num1: ${num1}`)
            } else {
                num1 = newNumber1
                console.log(`Num1: ${num1}`)
                display.textContent = num1
                console.log('working')
            }
    } else {
        let newNum2 = num2.split('')
        newNum2.pop()
        let newNumber2 = newNum2.join('')
        if (newNumber2 == '') {
            numberOfClicks2 = 0;
            newNumber2 = '0'
            num2 = newNumber2
            display.textContent = num2
            console.log(`Num2: ${num2}`)
        } else {
            num2 = newNumber2
            console.log(`Num2: ${num2}`)
            display.textContent = num2
        }
    }
})
