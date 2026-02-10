let currentValue = '0';
let previousValue = null;
let operator = null;
let shouldResetDisplay = false;

const display = document.querySelector('.result');
const buttons = document.querySelectorAll('.btn');

function updateDisplay() {
    let displayValue = currentValue;
    if (displayValue.includes('.')) {
        const parts = displayValue.split('.');
        parts[0] = parseFloat(parts[0]).toLocaleString('ru-RU');
        displayValue = parts.join(',');
    } else {
        displayValue = parseFloat(displayValue).toLocaleString('ru-RU');
    }
    display.textContent = displayValue;
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentValue = num === '.' ? '0.' : num;
        shouldResetDisplay = false;
    } else {
        if (num === '.' && currentValue.includes('.')) return;
        if (currentValue === '0' && num !== '.') {
            currentValue = num;
        } else {
            currentValue += num;
        }
    }
    updateDisplay();
}

function clearAll() {
    currentValue = '0';
    previousValue = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function toggleSign() {
    currentValue = (parseFloat(currentValue) * -1).toString();
    updateDisplay();
}

function percentage() {
    currentValue = (parseFloat(currentValue) / 100).toString();
    updateDisplay();
}

function setOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }
    operator = op;
    previousValue = currentValue;
    shouldResetDisplay = true;
}

function calculate() {
    if (operator === null || previousValue === null) return;
    
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '−':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            result = prev / current;
            break;
        default:
            return;
    }

    currentValue = result.toString();
    operator = null;
    previousValue = null;
    shouldResetDisplay = true;
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const btnText = button.textContent;
        
        if (button.classList.contains('number')) {
            if (btnText === ',') {
                appendNumber('.');
            } else {
                appendNumber(btnText);
            }
        } else if (button.classList.contains('function')) {
            if (btnText === 'AC') {
                clearAll();
            } else if (btnText === '+/-') {
                toggleSign();
            } else if (btnText === '%') {
                percentage();
            }
        } else if (button.classList.contains('operator')) {
            if (btnText === '=') {
                calculate();
            } else {
                setOperator(btnText);
            }
        }
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key >= '0' && event.key <= '9') {
        appendNumber(event.key);
    } else if (event.key === '.') {
        appendNumber('.');
    } else if (event.key === '+') {
        setOperator('+');
    } else if (event.key === '-') {
        setOperator('−');
    } else if (event.key === '*') {
        setOperator('×');
    } else if (event.key === '/') {
        event.preventDefault();
        setOperator('÷');
    } else if (event.key === 'Enter' || event.key === '=') {
        calculate();
    } else if (event.key === 'Escape') {
        clearAll();
    } else if (event.key === '%') {
        percentage();
    }
});