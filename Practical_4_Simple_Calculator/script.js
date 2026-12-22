// Practical 4 – Unit 4: JavaScript Fundamentals
// Interactive Simple Calculator by Divyanshu Devesh (RU-26-00887)

// Separate functions for each arithmetic operation
function addNumbers(a, b) {
    return a + b;
}

function subtractNumbers(a, b) {
    return a - b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function divideNumbers(a, b) {
    // Conditional statement to prevent division by zero
    if (b === 0) {
        return null;
    }
    return a / b;
}

// DOM element references
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result-box");
const resultValue = document.getElementById("result-value");
const resultDetail = document.getElementById("result-detail");

const addBtn = document.getElementById("btn-add");
const subBtn = document.getElementById("btn-sub");
const mulBtn = document.getElementById("btn-mul");
const divBtn = document.getElementById("btn-div");
const clearBtn = document.getElementById("btn-clear");

// Helper function to validate inputs
function readInputs() {
    const raw1 = num1Input.value.trim();
    const raw2 = num2Input.value.trim();

    if (raw1 === "" || raw2 === "") {
        showError("Please enter both numbers before calculating.");
        return null;
    }

    const a = Number(raw1);
    const b = Number(raw2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        showError("Please enter valid numeric values.");
        return null;
    }

    return { a, b };
}

function formatNumber(value) {
    return Number.isInteger(value) ? value.toString() : parseFloat(value.toFixed(6)).toString();
}

function showResult(result, expression) {
    resultBox.classList.remove("error");
    resultBox.classList.add("success");
    resultValue.textContent = formatNumber(result);
    resultDetail.textContent = expression;
}

function showError(message) {
    resultBox.classList.remove("success");
    resultBox.classList.add("error");
    resultValue.textContent = message;
    resultDetail.textContent = "";
}

// Attach click event listeners using addEventListener()
addBtn.addEventListener("click", function () {
    const inputs = readInputs();
    if (!inputs) return;
    const result = addNumbers(inputs.a, inputs.b);
    showResult(result, `${inputs.a} + ${inputs.b} = ${formatNumber(result)}`);
});

subBtn.addEventListener("click", function () {
    const inputs = readInputs();
    if (!inputs) return;
    const result = subtractNumbers(inputs.a, inputs.b);
    showResult(result, `${inputs.a} − ${inputs.b} = ${formatNumber(result)}`);
});

mulBtn.addEventListener("click", function () {
    const inputs = readInputs();
    if (!inputs) return;
    const result = multiplyNumbers(inputs.a, inputs.b);
    showResult(result, `${inputs.a} × ${inputs.b} = ${formatNumber(result)}`);
});

divBtn.addEventListener("click", function () {
    const inputs = readInputs();
    if (!inputs) return;
    const result = divideNumbers(inputs.a, inputs.b);

    if (result === null) {
        showError("Error: Division by zero is not allowed.");
        return;
    }

    showResult(result, `${inputs.a} ÷ ${inputs.b} = ${formatNumber(result)}`);
});

clearBtn.addEventListener("click", function () {
    num1Input.value = "";
    num2Input.value = "";
    resultBox.classList.remove("success", "error");
    resultValue.textContent = "Enter two numbers and choose an operation";
    resultDetail.textContent = "";
    num1Input.focus();
});
