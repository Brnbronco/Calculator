const display = document.getElementById("display");
let justCalculated = false;

function append(value) {
if (justCalculated) {
display.value = "";
justCalculated = false;
}
display.value += value;
}

function clearDisplay() {
display.value = "";
}

function calculate() {
try {
display.value = eval(display.value);
justCalculated = true;
} catch {
display.value = "Error";
justCalculated = true;
}
}

function sqrt() {
display.value = Math.sqrt(eval(display.value));
justCalculated = true;
}

function square() {
display.value = Math.pow(eval(display.value), 2);
justCalculated = true;
}

function sin() {
display.value = Math.sin(toRadians(eval(display.value)));
justCalculated = true;
}

function cos() {
display.value = Math.cos(toRadians(eval(display.value)));
justCalculated = true;
}

function tan() {
display.value = Math.tan(toRadians(eval(display.value)));
justCalculated = true;
}

function pi() {
append(Math.PI);
}

function toRadians(deg) {
return deg * (Math.PI / 180);
}

// Keyboard support
document.addEventListener("keydown", (event) => {
const key = event.key;

if (/[0-9+\-*/().%]/.test(key)) append(key);
else if (key === "Enter") calculate();
else if (key === "Backspace") display.value = display.value.slice(0, -1);
else if (key.toLowerCase() === "c") clearDisplay();
});