const prevDisplay = document.querySelector('.previous');
const currDisplay = document.querySelector('.current');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalButton = document.querySelector('.equal');
const clearButton = document.querySelector('.ac');

let currentInput = '';
let previousInput = '';
let operator = '';
let resultDisplayed = false;

function updateDisplay() {
  currDisplay.textContent = currentInput || '0';
  prevDisplay.textContent = previousInput
    ? `${previousInput} ${operator}`
    : '';
}

numberButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (resultDisplayed) {
      currentInput = '';
      resultDisplayed = false;
    }
    if (btn.textContent === '.' && currentInput.includes('.')) return;
    currentInput += btn.textContent;
    updateDisplay();
  });
});

operatorButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentInput === '') return;
    if (previousInput !== '') calculate();
    operator = btn.textContent;
    previousInput = currentInput;
    currentInput = '';
    updateDisplay();
  });
});

equalButton.addEventListener('click', () => {
  if (previousInput === '' || currentInput === '') return;
  const expression = `${previousInput} ${operator} ${currentInput}`;
  calculate();
  prevDisplay.textContent = `${expression} =`;
  currDisplay.textContent = currentInput;
  resultDisplayed = true;
});

clearButton.addEventListener('click', () => {
  currentInput = '';
  previousInput = '';
  operator = '';
  updateDisplay();
});

function calculate() {
  let result;
  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);
  if (isNaN(prev) || isNaN(curr)) return;

  switch (operator) {
    case '+':
      result = prev + curr;
      break;
    case '-':
      result = prev - curr;
      break;
    case 'x':
      result = prev * curr;
      break;
    case '/':
      result = curr === 0 ? 'Error' : prev / curr;
      break;
    default:
      return;
  }

  currentInput = result.toString();
  previousInput = '';
  operator = '';
}
