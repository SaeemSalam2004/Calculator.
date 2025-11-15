const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let operator = "";
let firstValue = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value >= "0" && value <= "9") {
      currentInput += value;
      display.value = currentInput;
    } 
    else if (value === "C") {
      currentInput = "";
      firstValue = "";
      operator = "";
      display.value = "";
    } 
    else if (value === "=") {
      let result;
      const secondValue = parseFloat(currentInput);

      if (operator === "+") result = firstValue + secondValue;
      else if (operator === "-") result = firstValue - secondValue;
      else if (operator === "*") result = firstValue * secondValue;
      else if (operator === "/") {
        if (secondValue === 0) result = "Error";
        else result = firstValue / secondValue;
      }

      display.value = result;
      currentInput = "";
      operator = "";
    } 
    else { // operator buttons
      firstValue = parseFloat(currentInput);
      operator = value;
      currentInput = "";
    }
  });
});
