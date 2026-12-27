const form = document.getElementById('form');
const input = document.getElementById('task');
const list = document.getElementById('list');
let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function render() {
  list.innerHTML = '';
  tasks.forEach((task, i) => {
    const li = document.createElement('li');
    li.textContent = task;
    const btn = document.createElement('button');
    btn.textContent = 'Remove';
    btn.onclick = () => { tasks.splice(i, 1); save(); };
    li.appendChild(btn);
    list.appendChild(li);
  });
}
function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  render();
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const value = input.value.trim();
  if (value) { tasks.push(value); input.value = ''; save(); }
});
render();
