import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:3001';

const COLUMNS = [
    { key: 'new', label: 'Новая' },
    { key: 'in_progress', label: 'В работе' },
    { key: 'done', label: 'Выполнена' },
];

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const loadTasks = async () => {
        try {
            const res = await axios.get(`${API_URL}/tasks`);
            setTasks(res.data);
        } catch (err) {
            console.error('Ошибка загрузки:', err);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    const createTask = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        try {
            await axios.post(`${API_URL}/tasks`, { title, description });
            setTitle('');
            setDescription('');
            loadTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const changeStatus = async (id, status) => {
        try {
            await axios.put(`${API_URL}/tasks/${id}`, { status });
            loadTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const deleteTask = async (id) => {
        try {
            await axios.delete(`${API_URL}/tasks/${id}`);
            loadTasks();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="app">
            <header className="header">
                <h1>Task Manager</h1>
                <p className="subtitle">Производственная практика</p>
                <p className="subtitle">ООО «Е-Софт»</p>
            </header>

            <form onSubmit={createTask} className="create-form">
                <input
                    type="text"
                    placeholder="Название"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input"
                />
                <input
                    type="text"
                    placeholder="Описание"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="input"
                />
                <button type="submit" className="btn btn-primary">Создать</button>
            </form>

            <div className="board">
                {COLUMNS.map((col) => {
                    const colTasks = tasks.filter((t) => t.status === col.key);
                    return (
                        <div key={col.key} className="column">
                            <div className="column-head">
                                <span className={`column-dot dot-${col.key}`}></span>
                                <span className="column-title">{col.label}</span>
                                <span className="column-count">{colTasks.length}</span>
                            </div>
                            <div className="column-body">
                                {colTasks.length === 0 && (
                                    <p className="empty">Пусто</p>
                                )}
                                {colTasks.map((task) => (
                                    <div key={task.id} className="task-card">
                                        <div className="task-top">
                                            <h3 className="task-title">{task.title}</h3>
                                            <button
                                                onClick={() => deleteTask(task.id)}
                                                className="task-del"
                                                title="Удалить"
                                            >
                                                ×
                                            </button>
                                        </div>
                                        {task.description && (
                                            <p className="task-desc">{task.description}</p>
                                        )}
                                        <div className="task-bottom">
                                            <select
                                                value={task.status}
                                                onChange={(e) => changeStatus(task.id, e.target.value)}
                                                className="status-select"
                                            >
                                                <option value="new">Новая</option>
                                                <option value="in_progress">В работе</option>
                                                <option value="done">Выполнена</option>
                                            </select>
                                            <span className="task-date">
                                                {new Date(task.created_at).toLocaleDateString('ru-RU')}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default App;