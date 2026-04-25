let display = document.getElementById("display");

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);

        addToHistory(expression, result);

        display.value = result;
    } catch {
        display.value = "Error";
    }
}

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (!isNaN(key) || "+-*/.%".includes(key)) {
        append(key);
    } 
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    } 
    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    } 
    else if (key === "Escape") {
        clearDisplay();
    }
});
function append(value) {
    if (display.value === "0") {
        display.value = value;
    } else {
        display.value += value;
    }
}
let historyList = document.getElementById("historyList");

function addToHistory(expression, result) {
    let li = document.createElement("li");
    li.textContent = expression + " = " + result;
    historyList.appendChild(li);
}

function clearHistory() {
    historyList.innerHTML = "";
    localStorage.removeItem("calcHistory");
}