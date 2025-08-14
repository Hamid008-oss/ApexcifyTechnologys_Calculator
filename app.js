let display = document.getElementById('display');

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = ''
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = 'Error';
    }
}

// Bonus: Keyboard Support


document.addEventListener('keydown', (event) => {
    if ((event.key >= '0' && event.key <= '9') || ['+', '-', '*', '/','.'].includes(event.key)) {
        appendValue(event.key);
    }
    if (event.key === 'Enter') {
        calculateResult();
    }
    if (event.key === 'Backspace') {
        display.value = display.value.slice(0, -1);
    }
    if (event.key.toLowerCase() === 'c') {
        clearDisplay();
    }
});