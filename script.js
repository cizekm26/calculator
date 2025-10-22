let a = '';
let b = '';
let operator = '';
let currentOperand = 1;
let calculated = false;

const digits = document.querySelectorAll('.digit');
const operators = document.querySelectorAll('.operator');
const display = document.querySelector('#display');
const calculate = document.querySelector('#calculate');
const clearBtn = document.querySelector('#clear');

digits.forEach((button) => button.addEventListener('click',
    () => addNumber(button.textContent)
));
operators.forEach((operator) => operator.addEventListener('click', () =>
    addOperator(operator.textContent)
));
clearBtn.addEventListener('click', () => {
    clear();
})

calculate.addEventListener('click', () => {
    if(a.length > 0 && b.length > 0 && operator.length > 0) {
        doCalculation();
    } else {
        alert('Please enter numbers and operator');
    }
});

function doCalculation() {
    display.value = operate(operator, parseInt(a), parseInt(b));
    a = display.value;
    b = '';
    operator = ''; 
    calculated = true;
}

function clear() {
    display.value = '';
    a = '';
    b = '';
    operator = '';
    calculated = false;
}

function addOperator(value) {
    if(a.length > 0){
        if (operator.length === 0 && b.length === 0){
            display.value += value;
            operator = value;
        } else {
            doCalculation();
        }
    }
}

function addNumber(number) {
    if(calculated) {
        display.value = number;
        calculated = false;
    } else if(operator.length === 0) {
        a += number;
        display.value += number;
    } else {
        b += number;
        display.value += number;
    }
}

function operate(operator, a, b) {
    switch(operator) {
        case '+':
            return Math.round(add(a, b));
        case '-':
            return Math.round(substract(a, b));
        case '*':
            return Math.round(multipy(a, b));
        case '/':
            return Math.round(divide(a, b));
    }
    return null;
}

function add(a, b) {
    return a + b;
}

function substract(a, b) {
    return a - b;
}

function multipy(a, b) {
    return a * b;
}

function divide(a, b) {
    if(b === 0) {
        alert('Cannot divide with 0');
        return '';
    }else {
        return a / b;
    }
}