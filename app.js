let display = document.getElementById('display')

// Function to handle button click
function number(value) {
    if (value === "AC") {
        display.value = "";
    }
    else if (value === "Del") {
        display.value = display.value.slice(0, -1);
    }
    else if (value === "=") {
        display.value = eval(display.value.replace(/x/g, '*'));
    }
    else {
        display.value += value;
    }
}

// Add event to all buttons
document.querySelectorAll("input[type='button']").forEach(button => {
    button.onclick = () => number(button.value);
});