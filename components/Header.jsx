export default function Header({ total, done }) {
return (
<header className="header">
<h1>🟡 Kanary Lite</h1>
<p className="subtitle">Organize suas tarefas com simplicidade</p>
<div className="badge">
{done}/{total} concluídas
</div>
</header>
);
}