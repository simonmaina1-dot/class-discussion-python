let calculationHistory = [];

function addToHistory(num1, num2, operator, result) {
    calculationHistory.push({
        operand1: num1,
        operand2: num2,
        operator: operator,
        result: result
    });
}

function displayHistory() {
    if (calculationHistory.length === 0) {
        console.log("No calculations stored yet.");
        return;
    }

    console.log("---- Calculation History ----");
    calculationHistory.forEach((entry, index) => {
        console.log(
            `${index + 1}. ${entry.operand1} ${entry.operator} ${entry.operand2} = ${entry.result}`
        );
    });
}

function add(num1, num2) {
    const result = num1 + num2;
    addToHistory(num1, num2, "+", result);
    return result;
}

function subtract(num1, num2) {
    const result = num1 - num2;
    addToHistory(num1, num2, "-", result);
    return result;
}

function multiply(num1, num2) {
    const result = num1 * num2;
    addToHistory(num1, num2, "*", result);
    return result;
}

function divide(num1, num2) {
    if (num2 === 0) {
        console.log("Error: Cannot divide by zero.");
        return;
    }
    const result = num1 / num2;
    addToHistory(num1, num2, "/", result);
    return result;
}

console.log(add(10, 5));
console.log(subtract(20, 8));
console.log(multiply(4, 7));
console.log(divide(50, 2));
displayHistory();

  console.log("Error: Cannot divide by zero.")