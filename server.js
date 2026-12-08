const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const dataPath = path.join(__dirname, 'data', 'tasks.json');

function readTasks() {
  if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, '[]');
  }

  const data = fs.readFileSync(dataPath);
  return JSON.parse(data);
}

function saveTasks(tasks) {
  fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2));
}

app.get('/tasks', (req, res) => {
  res.json(readTasks());
});

app.post('/tasks', (req, res) => {
  const tasks = readTasks();

  const newTask = {
    id: Date.now(),
    text: req.body.text,
    done: false
  };

  tasks.push(newTask);
  saveTasks(tasks);

  res.json(newTask);
});

app.put('/tasks/:id', (req, res) => {
  const tasks = readTasks();

  const updated = tasks.map(task => {
    if (task.id == req.params.id) {
      task.done = !task.done;
    }
    return task;
  });

  saveTasks(updated);
  res.json({ success: true });
});

app.delete('/tasks/:id', (req, res) => {
  const tasks = readTasks();

  const filtered = tasks.filter(task => task.id != req.params.id);

  saveTasks(filtered);

  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
