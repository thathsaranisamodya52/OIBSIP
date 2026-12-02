const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const clearButton = document.querySelector('[data-clear]');
const previousOperandText = document.getElementById('previous-operand');
const currentOperandText = document.getElementById('current-operand');

let currentOperand = '0';
let previousOperand = '';
let operation = undefined;
let shouldResetScreen = false;

function updateDisplay() {
    currentOperandText.innerText = currentOperand;
    if (operation != null) {
        previousOperandText.innerText = `${previousOperand} ${operation}`;
    } else {
        previousOperandText.innerText = '';
    }
}

function appendNumber(number) {
    if (currentOperand === 'Error: Div by 0' || shouldResetScreen) {
        currentOperand = '';
        shouldResetScreen = false;
    }
    if (number === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number;
    } else {
        currentOperand += number;
    }
    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentOperand === 'Error: Div by 0') return;
    if (currentOperand === '' && previousOperand !== '') {
        operation = selectedOperator;
        updateDisplay();
        return;
    }
    if (previousOperand !== '') {
        compute();
    }
    operation = selectedOperator;
    previousOperand = currentOperand;
    currentOperand = '';
    updateDisplay();
}

function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '−':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            if (current === 0) {
                currentOperand = 'Error: Div by 0';
                previousOperand = '';
                operation = undefined;
                updateDisplay();
                return;
            }
            computation = prev / current;
            break;
        default:
            return;
    }

    currentOperand = Math.round(computation * 100000000) / 100000000;
    currentOperand = currentOperand.toString();
    operation = undefined;
    previousOperand = '';
    shouldResetScreen = true;
    updateDisplay();
}

function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    updateDisplay();
}

function deleteNumber() {
    if (currentOperand === 'Error: Div by 0' || shouldResetScreen) {
        clear();
        return;
    }
    currentOperand = currentOperand.toString().slice(0, -1);
    if (currentOperand === '' || currentOperand === '-') {
        currentOperand = '0';
    }
    updateDisplay();
}

// Event Listeners
numberButtons.forEach(button => {
    button.addEventListener('click', () => appendNumber(button.innerText));
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => chooseOperator(button.dataset.operator));
});

equalsButton.addEventListener('click', compute);
clearButton.addEventListener('click', clear);
deleteButton.addEventListener('click', deleteNumber);
