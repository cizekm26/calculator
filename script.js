let a;
let b;
let operator;

function operate(operator, a, b) {
    switch(operator) {
        case '+':
            add(a, b);
            break;
        case '-':
            substract(a, b);
            break;
        case '*':
            multipy(a, b);
            break;
        case '/':
            divide(a, b);
            break;
    }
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
    return a / b;
}