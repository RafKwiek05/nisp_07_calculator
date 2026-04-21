// script.js
class Calculator {
    constructor() {
        this.displayValue = '0';
        this.stack = [];
        this.isRpnMode = false;
        this.waitingForOperand = false;
    }

    updateDisplay() {
        const display = document.getElementById('display');
        // Skracanie długich liczb, żeby nie wychodziły poza ekran
        display.value = this.displayValue.toString().substring(0, 9);
    }

    appendNumber(number) {
        if (this.displayValue === '0' || this.waitingForOperand) {
            this.displayValue = number;
            this.waitingForOperand = false;
        } else {
            this.displayValue += number;
        }
        this.updateDisplay();
    }

    appendDecimal() {
        if (!this.displayValue.includes('.')) {
            this.displayValue += '.';
            this.updateDisplay();
        }
    }

    clear() {
        this.displayValue = '0';
        this.stack = [];
        this.updateDisplay();
    }

    handleOperator(operator) {
        const value = parseFloat(this.displayValue);

        if (this.isRpnMode) {
            // Logika RPN: Operator wykonuje działanie na liczbach ze stosu
            if (this.stack.length < 1) return;
            const b = value;
            const a = this.stack.pop();
            const result = this.performCalculation(a, b, operator);
            this.displayValue = result;
            this.waitingForOperand = true;
        } else {
            // Logika Standard: Uproszczona wersja (natychmiastowe działanie)
            if (this.stack.length === 0) {
                this.stack.push(value);
            } else {
                const result = this.performCalculation(this.stack.pop(), value, operator);
                this.displayValue = result;
                this.stack.push(result);
            }
            this.waitingForOperand = true;
        }
        this.updateDisplay();
    }

    performCalculation(a, b, operator) {
        switch (operator) {
            case '+': return a + b;
            case '-': return a - b;
            case '*': return a * b;
            case '/': return b !== 0 ? a / b : 'Error';
            default: return b;
        }
    }

    enterRPN() {
        // W RPN 'Enter' wrzuca aktualną liczbę na stos
        this.stack.push(parseFloat(this.displayValue));
        this.waitingForOperand = true;
        console.log("Stack:", this.stack);
    }

    toggleMode() {
        this.isRpnMode = !this.isRpnMode;
        this.clear();
        const modeLabel = document.getElementById('mode-label');
        modeLabel.innerText = this.isRpnMode ? "Mode: RPN" : "Mode: Standard";
        // Zmiana tekstu na przycisku = / Enter
        document.querySelector('.btn-equal').innerText = this.isRpnMode ? 'ENT' : '=';
    }
}

const calc = new Calculator();

// Interfejs dla HTML
function appendToDisplay(val) { 
    if (['+','-','*','/'].includes(val)) calc.handleOperator(val);
    else if (val === '.') calc.appendDecimal();
    else calc.appendNumber(val);
}
function clearDisplay() { calc.clear(); }
function calculate() { 
    if (calc.isRpnMode) calc.enterRPN();
    else calc.handleOperator(); // W standardowym działa jak '='
}
function toggleCalculatorMode() { calc.toggleMode(); }