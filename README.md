# Lista de Tarefas (Task Manager)

Uma aplicação React para gerenciamento de tarefas com persistência local.

## Como rodar o projeto na máquina local

### Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**

### Passos para execução

1. **Clone o projeto ou extraia os arquivos**

```
bash
   cd src

```

2. **Instale as dependências**

```
bash
   npm install

```

ou

```
bash
   yarn install

```

3. **Inicie o servidor de desenvolvimento**

```
bash
   npm run dev

```

ou

```
bash
   yarn dev

```

4. **Acesse a aplicação**
   Abra o navegador e vá para: `http://localhost:5173`

### Comandos disponíveis

| Comando           | Descrição                            |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento |
| `npm run build`   | Builda o projeto para produção       |
| `npm run preview` | Visualiza o build de produção        |

## Estrutura do projeto

```
src/
├── components/
│   ├── Header.jsx      # Componente de cabeçalho
│   ├── TaskForm.jsx    # Formulário para adicionar tarefas
│   ├── TaskItem.jsx    # Item individual de tarefa
│   ├── TaskList.jsx    # Lista de tarefas
│   └── style.css       # Estilos dos componentes
├── App.jsx             # Componente principal
└── main.jsx            # Ponto de entrada
```

## Funcionalidades

- ✅ Adicionar novas tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Excluir tarefas
- ✅ Limpar tarefas concluídas
- ✅ Persistência automática no localStorage

## Tecnologias

- React
- Vite
- CSS
