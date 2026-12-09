document.body.innerHTML = `
  <h1 id="view">0</h1>
  <button id="minus">-1</button>
  <button id="reset">초기화</button>
  <button id="plus">+1</button>
`;

let count = 0;

function render() {
  document.querySelector('#view').textContent = count;
}

document.querySelector('#plus').addEventListener('click', () => { count++; render(); });
document.querySelector('#minus').addEventListener('click', () => { count--; render(); });
document.querySelector('#reset').addEventListener('click', () => { count = 0; render(); });

render();
