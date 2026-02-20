import { useState } from "react";


export default function TaskForm({ onAdd }) {
const [input, setInput] = useState("");


function handleSubmit(e) {
e.preventDefault();
const text = input.trim();
if (!text) return;
onAdd(text);
setInput("");
}


return (
<form className="form" onSubmit={handleSubmit}>
<input
type="text"
placeholder="Digite uma nova tarefa..."
value={input}
onChange={(e) => setInput(e.target.value)}
/>
<button type="submit">Adicionar</button>
</form>
);
}