// Select display screen
let screen = document.querySelector('#screen');

// Select all buttons
let buttons = document.querySelectorAll('.btn');

// Loop through each button and add click event
buttons.forEach(button => {
    button.addEventListener('click', (e) => {

        // Get button value
        let value = e.target.innerText;

        // Replace symbols for JS evaluation
        if (value === '×') value = '*';
        if (value === '÷') value = '/';

        // Get last character from screen
        let lastChar = screen.value.slice(-1);

        // Prevent multiple operators like ++ or --
        if (['+', '-', '*', '/'].includes(lastChar) && ['+', '-', '*', '/'].includes(value)) {
            screen.value = screen.value.slice(0, -1);
        }

        // Skip special function buttons (handled separately)
        if (['AC','CE','sin','cos','tan','log','√','x!','π','e','='].includes(value)) {
            return;
        }

        // Add value to screen
        screen.value += value;
    });
});

// Evaluate expression when "=" is clicked
document.getElementById("eval").addEventListener("click", () => {
    try {
        // Calculate result
        screen.value = eval(screen.value);
    } catch {
        // Handle invalid expressions
        screen.value = "Error";
    }
});

// Clear entire screen
function clearScreen() {
    screen.value = "";
}

// Remove last character (backspace)
function backspc() {
    screen.value = screen.value.slice(0, -1);
}

// Convert degrees to radians (for trig functions)
function toRadians(val) {
    return val * Math.PI / 180;
}

// Calculate sine
function sin() {
    screen.value = Math.sin(toRadians(Number(screen.value)));
}

// Calculate cosine
function cos() {
    screen.value = Math.cos(toRadians(Number(screen.value)));
}

// Calculate tangent
function tan() {
    screen.value = Math.tan(toRadians(Number(screen.value)));
}

// Square root
function sqrt() {
    screen.value = Math.sqrt(Number(screen.value));
}

// Log base 10
function log() {
    screen.value = Math.log10(Number(screen.value));
}

// Power function (adds ** operator)
function pow() {
    screen.value += "**";
}

// Insert value of Pi
function pi() {
    screen.value += Math.PI;
}

// Insert value of Euler's number
function e() {
    screen.value += Math.E;
}

// Factorial function
function fact() {
    let num = Number(screen.value);

    // Check for invalid input
    if (num < 0 || !Number.isInteger(num)) {
        screen.value = "Error";
        return;
    }

    // Calculate factorial
    let f = 1;
    for (let i = 1; i <= num; i++) {
        f *= i;
    }

    screen.value = f;
}