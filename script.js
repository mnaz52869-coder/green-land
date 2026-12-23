
console.log('script loaded');
const display = document.querySelector('input');
const button = document.querySelectorAll('button');

button.forEach ((button)=> {
  button.addEventListener('click', () => {
    if (button.textContent === 'C') {
      display.value = '';
    } else if (button.textContent === '=') {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = 'Error';
      }
    } else {
      display.value += button.textContent;
    }
  });
});