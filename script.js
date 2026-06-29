const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

function updateDisplay() {
    display.value = currentInput;
}

function appendValue(value) {

    if(value === ".") {
        let parts = currentInput.split(/[\+\-\*\/]/);
        let last = parts[parts.length - 1];

        if(last.includes(".")) return;
    }

    currentInput += value;
    updateDisplay();
}

function clearDisplay() {
    currentInput = "";
    updateDisplay();
}

function deleteLast() {
    currentInput = currentInput.slice(0,-1);
    updateDisplay();
}

function toggleSign() {

    if(currentInput === "") return;

    let number = parseFloat(currentInput);

    if(!isNaN(number)){
        number = number * -1;
        currentInput = number.toString();
        updateDisplay();
    }
}

function percentage() {

    if(currentInput === "") return;

    let number = parseFloat(currentInput);

    if(!isNaN(number)){
        currentInput = (number / 100).toString();
        updateDisplay();
    }
}

function calculate() {

    try {

        let result = Function('"use strict";return (' + currentInput + ')')();

        if(result === Infinity){
            display.value = "Cannot divide by zero";
            currentInput = "";
            return;
        }

        currentInput = result.toString();
        updateDisplay();

    } catch {
        display.value = "Error";
        currentInput = "";
    }
}

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if(value){
            appendValue(value);
        }

        if(action === "clear"){
            clearDisplay();
        }

        if(action === "delete"){
            deleteLast();
        }

        if(action === "toggle"){
            toggleSign();
        }

        if(action === "percent"){
            percentage();
        }

        if(action === "equals"){
            calculate();
        }

    });

});

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if(!isNaN(key) || ["+","-","*","/","."].includes(key)){
        appendValue(key);
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        deleteLast();
    }

    if(key === "Escape"){
        clearDisplay();
    }

});