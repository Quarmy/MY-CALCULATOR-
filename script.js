class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement, historyListElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.historyListElement = historyListElement;
        this.clear();
        this.history = [];
        this.memory = 0;
        this.radianMode = false;
        this.shouldClearDisplay = false;
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.radianMode = false;
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === '') {
            this.currentOperand = '0';
        }
    }

    appendNumber(number) {
        if (this.shouldClearDisplay) {
            this.currentOperand = '';
            this.shouldClearDisplay = false;
        }
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    chooseOperation(operation) {
        if (this.shouldClearDisplay) {
            this.shouldClearDisplay = false;
        }
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert("Cannot divide by zero!");
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            case 'power':
                computation = Math.pow(prev, current);
                break;
            default:
                return;
        }

        const expression = `${this.previousOperand} ${this.operation} ${this.currentOperand}`;
        this.currentOperand = computation.toString();
        this.addHistory(expression, computation);
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldClearDisplay = true;
    }

    handleMemory(op) {
        const current = parseFloat(this.currentOperand);
        switch(op) {
            case 'mem-c':
                this.memory = 0;
                break;
            case 'mem-r':
                this.currentOperand = this.memory.toString();
                this.shouldClearDisplay = true;
                break;
            case 'mem-p':
                if (!isNaN(current)) {
                    this.memory += current;
                }
                break;
            case 'mem-m':
                if (!isNaN(current)) {
                    this.memory -= current;
                }
                break;
        }
        this.updateDisplay();
    }

    scientificCompute(func) {
        if (this.shouldClearDisplay) {
            this.shouldClearDisplay = false;
        }

        if (func === 'open-paren' || func === 'close-paren') {
            this.appendNumber(func);
            this.updateDisplay();
            return;
        }

        let current = parseFloat(this.currentOperand);
        if (isNaN(current) && func !== 'pi' && func !== 'e') {
            alert("Please enter a number first for this operation!");
            this.clear();
            this.updateDisplay();
            return;
        }
        
        let result;
        let expression;
        const toRadians = (degrees) => degrees * (Math.PI / 180);
        switch (func) {
            case 'sin':
                result = this.radianMode ? Math.sin(current) : Math.sin(toRadians(current));
                expression = `sin(${this.currentOperand}${this.radianMode ? ' rad' : '°'})`;
                break;
            case 'cos':
                result = this.radianMode ? Math.cos(current) : Math.cos(toRadians(current));
                expression = `cos(${this.currentOperand}${this.radianMode ? ' rad' : '°'})`;
                break;
            case 'tan':
                result = this.radianMode ? Math.tan(current) : Math.tan(toRadians(current));
                expression = `tan(${this.currentOperand}${this.radianMode ? ' rad' : '°'})`;
                break;
            case 'log':
                if (current <= 0) {
                    alert("Logarithm of non-positive number is undefined!");
                    this.clear();
                    return;
                }
                result = Math.log10(current);
                expression = `log(${this.currentOperand})`;
                break;
            case 'ln':
                if (current <= 0) {
                    alert("Natural logarithm of non-positive number is undefined!");
                    this.clear();
                    return;
                }
                result = Math.log(current);
                expression = `ln(${this.currentOperand})`;
                break;
            case 'sqrt':
                if (current < 0) {
                    alert("Cannot take square root of a negative number!");
                    this.clear();
                    return;
                }
                result = Math.sqrt(current);
                expression = `√(${this.currentOperand})`;
                break;
            case 'square':
                result = current * current;
                expression = `(${this.currentOperand})^2`;
                break;
            case 'factorial':
                if (current < 0 || !Number.isInteger(current)) {
                    alert("Factorial is only for non-negative integers!");
                    this.clear();
                    return;
                }
                result = 1;
                for (let i = 2; i <= current; i++) {
                    result *= i;
                }
                expression = `${this.currentOperand}!`;
                break;
            case '%':
                result = current / 100;
                expression = `${this.currentOperand}%`;
                break;
            case 'pi':
                result = Math.PI;
                expression = `π`;
                break;
            case 'e':
                result = Math.E;
                expression = `e`;
                break;
            case 'inv':
                if (current === 0) {
                    alert("Cannot divide by zero!");
                    this.clear();
                    return;
                }
                result = 1 / current;
                expression = `1/${this.currentOperand}`;
                break;
            case 'rad':
                this.radianMode = !this.radianMode;
                this.updateDisplay();
                return;
            case '÷':
            case '×':
            case '+':
            case '-':
            case 'power':
                this.chooseOperation(func);
                return;
            default:
                return;
        }

        this.currentOperand = result.toString();
        this.addHistory(expression, result);
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldClearDisplay = true;
    }

    getDisplayNumber(number) {
        if (number === undefined || number === null) return '';
        const stringNumber = number.toString();
        if (stringNumber === '') return '';
        if (isNaN(number) || !isFinite(number)) return stringNumber;
        if (Math.abs(number) >= 1e15 || (Math.abs(number) < 1e-6 && Math.abs(number) !== 0)) {
            return number.toExponential(10);
        }
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits.slice(0, 10)}`;
        } else {
            return integerDisplay;
        }
    }

    addHistory(expression, result) {
        const historyItem = {
            expression: expression,
            result: result,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        };
        this.history.unshift(historyItem);
        this.renderHistory();
    }

    clearHistory() {
        this.history = [];
        this.renderHistory();
    }

    renderHistory() {
        this.historyListElement.innerHTML = '';
        this.history.forEach(item => {
            const historyDiv = document.createElement('div');
            historyDiv.classList.add('history-item');
            historyDiv.innerHTML = `
                <div class="expression">${item.expression}</div>
                <div class="result">${this.getDisplayNumber(item.result)}</div>
            `;
            this.historyListElement.appendChild(historyDiv);
        });
    }

    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand) +
                                                    (this.radianMode ? ' RAD' : '');
        if (this.operation != null && this.previousOperand !== '') {
            this.previousOperandTextElement.innerText =
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

// --- DOM Element Selection ---
const numberButtons = document.querySelectorAll('.button.number');
const operatorButtons = document.querySelectorAll('.button.operator');
const scientificButtons = document.querySelectorAll('.button.scientific');
const equalsButton = document.querySelector('.button.equals');
const clearButton = document.querySelector('.button.ac');
const deleteButton = document.querySelector('.button.delete');
const percentButton = document.querySelector('.button.percent');
const memoryButtons = document.querySelectorAll('.button.memory');

const previousOperandTextElement = document.querySelector('.previous-operand');
const currentOperandTextElement = document.querySelector('.current-operand');
const historyListElement = document.querySelector('.history-list');

const calculatorContainer = document.querySelector('.calculator-container');
const historyPanel = document.querySelector('.history-panel');
const themeToggleButtonMobile = document.querySelector('.theme-toggle-button-mobile');
const themeToggleButtonDesktop = document.querySelector('.theme-toggle-button-desktop');
const clearHistoryButton = document.querySelector('.clear-history-button');
const menuBtn = document.querySelector('.menu-button');

const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement, historyListElement);

// --- Event Listeners ---
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const op = button.dataset.op || button.innerText;
        calculator.chooseOperation(op);
        calculator.updateDisplay();
    });
});

scientificButtons.forEach(button => {
        button.addEventListener('click', () => {
        const func = button.dataset.op || button.innerText;
        calculator.scientificCompute(func);
        calculator.updateDisplay();
    });
});

memoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        const op = button.dataset.op;
        calculator.handleMemory(op);
    });
});

equalsButton.addEventListener('click', () => {
    calculator.compute();
    calculator.updateDisplay();
});

clearButton.addEventListener('click', () => {
    calculator.clear();
    calculator.updateDisplay();
});

deleteButton.addEventListener('click', () => {
        calculator.delete();
    calculator.updateDisplay();
});

if (percentButton) {
    percentButton.addEventListener('click', () => {
        calculator.scientificCompute('%');
        calculator.updateDisplay();
    });
}

// --- Tab switching logic ---
const tabButtons = document.querySelectorAll('.tab-button');
const tabDots = document.querySelectorAll('.tab-dots .dot');
const keypadGrid = document.querySelector('.keypad-grid');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabDots.forEach(dot => dot.classList.remove('active'));
        button.classList.add('active');
        const tab = button.dataset.tab;
        document.querySelector(`.tab-dots .dot[data-tab="${tab}"]`).classList.add('active');
        if (tab === 'calculator') {
            keypadGrid.classList.remove('scientific-mode-active');
            calculatorContainer.classList.remove('scientific-mode-active');
        } else if (tab === 'scientific') {
            keypadGrid.classList.add('scientific-mode-active');
            calculatorContainer.classList.add('scientific-mode-active');
        }
        calculator.updateDisplay();
    });
});

// --- Theme Toggling and History Panel Controls ---
const themes = ['light', 'dark', 'purple-haze'];
let currentThemeIndex = themes.indexOf(localStorage.getItem('theme')) > -1 ? themes.indexOf(localStorage.getItem('theme')) : 0;

const applyTheme = (themeName) => {
    document.body.className = '';
    if (themeName !== 'light') {
        document.body.classList.add(`${themeName}-theme`);
    }
    localStorage.setItem('theme', themeName);
    updateThemeIcons();
};

const updateThemeIcons = () => {
    const theme = themes[currentThemeIndex];
    let icon;
    if (theme === 'light') {
        icon = '🌙';
    } else if (theme === 'dark') {
        icon = '☀️';
    } else if (theme === 'purple-haze') {
        icon = '🟣';
    } else {
        icon = '🌙';
    }
    if (themeToggleButtonMobile) {
        themeToggleButtonMobile.innerHTML = icon;
    }
    if (themeToggleButtonDesktop) {
        themeToggleButtonDesktop.innerHTML = icon;
    }
};

const toggleTheme = () => {
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    applyTheme(themes[currentThemeIndex]);
};

if (themeToggleButtonMobile) {
    themeToggleButtonMobile.addEventListener('click', toggleTheme);
}

if (themeToggleButtonDesktop) {
    themeToggleButtonDesktop.addEventListener('click', toggleTheme);
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme && themes.includes(savedTheme)) {
    currentThemeIndex = themes.indexOf(savedTheme);
}
applyTheme(themes[currentThemeIndex]);

if (clearHistoryButton) {
    clearHistoryButton.addEventListener('click', () => {
        calculator.clearHistory();
    });
}

if (menuBtn) {
    menuBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        historyPanel.classList.toggle('active');
    });
}

if (historyPanel) {
    calculatorContainer.addEventListener('click', (event) => {
        if (historyPanel.classList.contains('active') && !historyPanel.contains(event.target)) {
            historyPanel.classList.remove('active');
        }
    });
}

calculator.updateDisplay();
calculator.renderHistory();

document.addEventListener('keydown', e => {
    const key = e.key;
    if ((key >= '0' && key <= '9') || key === '.') {
        calculator.appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        let op = key;
        if (key === '*') op = '×';
        if (key === '/') op = '÷';
        calculator.chooseOperation(op);
    } else if (key === '=' || key === 'Enter') {
        e.preventDefault();
        calculator.compute();
    } else if (key === 'Backspace') {
        calculator.delete();
    } else if (key === 'Escape') {
        calculator.clear();
    }
    calculator.updateDisplay();
});