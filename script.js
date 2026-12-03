const result = document.getElementById("result");

function appendValue(value) {
    if (result.value === "Error") {
        result.value = "0";
    }

    if (result.value === "0" && /[0-9.]/.test(value)) {
        result.value = value;
    } else {
        result.value += value;
    }
}

function clearDisplay() {
    result.value = "0";
}

function deleteLast() {
    result.value = result.value.slice(0, -1) || "0";
}

function calculate() {
    try {
        const expression = result.value;

        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid calculation");
        }

        result.value = String(
            Number(answer.toFixed(10))
        );

    } catch {
        result.value = "Error";
    }
}

