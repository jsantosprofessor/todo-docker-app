const API = '/tasks';

async function loadTasks() {
  const response = await fetch(API);
  const tasks = await response.json();

  const list = document.getElementById('taskList');
  list.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = task.text;

    if (task.done) {
      span.classList.add('done');
    }

    span.onclick = async () => {
      await fetch(`${API}/${task.id}`, {
        method: 'PUT'
      });

      loadTasks();
    };

    const btn = document.createElement('button');
    btn.textContent = 'Excluir';

    btn.onclick = async () => {
      await fetch(`${API}/${task.id}`, {
        method: 'DELETE'
      });

      loadTasks();
    };

    li.appendChild(span);
    li.appendChild(btn);

    list.appendChild(li);
  });
}

async function addTask() {
  const input = document.getElementById('taskInput');

  if (!input.value.trim()) return;

  await fetch(API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      text: input.value
    })
  });

  input.value = '';

  loadTasks();
}

loadTasks();
