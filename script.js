const display = document.getElementById('display');

function appendNumber(num) {
    display.value += num;
}

function appendOperator(op) {
    const lastChar = display.value.slice(-1);
    if(['+', '-', '*', '/'].includes(lastChar)) return;
    if(display.value === '' && op !== '-') return; // prevent starting with operator except minus
    display.value += op;
}

function clearDisplay() {
    display.value = '';
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    if(display.value === '') return;
    try {
        display.value = eval(display.value);
    } catch {
        display.value = 'Error';
    }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if((e.key >= '0' && e.key <= '9') || e.key === '.') {
        appendNumber(e.key);
    } else if(['+', '-', '*', '/'].includes(e.key)) {
        appendOperator(e.key);
    } else if(e.key === 'Enter') {
        calculateResult();
    } else if(e.key === 'Backspace') {
        backspace();
    } else if(e.key.toLowerCase() === 'c') {
        clearDisplay();
    }
});