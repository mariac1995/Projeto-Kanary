export default function TaskItem({ task, onToggle, onDelete }) {
return (
<li className="task-item">
<label className="task-left">
<input
type="checkbox"
checked={task.completed}
onChange={() => onToggle(task.id)}
/>
<span className={task.completed ? "done" : ""}>
{task.text}
</span>
</label>


<button
className="delete"
onClick={() => onDelete(task.id)}
aria-label="Remover tarefa"
>
✕
</button>
</li>
);
}