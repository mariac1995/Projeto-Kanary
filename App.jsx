import { useEffect, useState, useMemo } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";


const STORAGE_KEY = "kanary_tasks";


export default function App() {
const [tasks, setTasks] = useState(() => {
const saved = localStorage.getItem(STORAGE_KEY);
return saved ? JSON.parse(saved) : [];
});


// persistência
useEffect(() => {
localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}, [tasks]);


// memo para evitar reprocessamento
const stats = useMemo(() => {
const total = tasks.length;
const done = tasks.filter((t) => t.completed).length;
return { total, done };
}, [tasks]);


function addTask(text) {
const newTask = {
id: crypto.randomUUID(),
text,
completed: false,
};
setTasks((prev) => [newTask, ...prev]);
}


function toggleTask(id) {
setTasks((prev) =>
prev.map((task) =>
task.id === id ? { ...task, completed: !task.completed } : task
)
);
}


function deleteTask(id) {
setTasks((prev) => prev.filter((task) => task.id !== id));
}


function clearCompleted() {
setTasks((prev) => prev.filter((task) => !task.completed));
}

 return (
    <>
      <Header stats={stats} />
      <TaskForm onAdd={addTask} />
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onClearCompleted={clearCompleted}
      />
    </>
  );
}
