import React, { useState, useEffect } from 'react';

const CRUDOperationsDemo = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ title: '', completed: false });
  const [editingTodo, setEditingTodo] = useState(null);

  // Fetch todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
      if (!response.ok) throw new Error('Failed to fetch todos');

      const data = await response.json();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchTodos();
  }, []);

  // Create new todo
  const createTodo = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    try {
      setLoading(true);
      setError(null);

      const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          completed: formData.completed,
          userId: 1
        })
      });

      if (!response.ok) throw new Error('Failed to create todo');

      const newTodo = await response.json();
      setTodos(prev => [newTodo, ...prev]);
      setFormData({ title: '', completed: false });
      console.log('Todo created:', newTodo);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Update todo
  const updateTodo = async (e) => {
    e.preventDefault();
    if (!editingTodo || !formData.title.trim()) return;

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${editingTodo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          completed: formData.completed,
          userId: 1
        })
      });

      if (!response.ok) throw new Error('Failed to update todo');

      const updatedTodo = await response.json();
      setTodos(prev => prev.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo));
      setEditingTodo(null);
      setFormData({ title: '', completed: false });
      console.log('Todo updated:', updatedTodo);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete todo');

      setTodos(prev => prev.filter(todo => todo.id !== id));
      console.log('Todo deleted:', id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Start editing
  const startEditing = (todo) => {
    setEditingTodo(todo);
    setFormData({ title: todo.title, completed: todo.completed });
  };

  return (
    <div className="crud-operations-demo">
      <h2>CRUD Operations Demo</h2>
      <p>Operasi Create, Read, Update, Delete dengan Fetch API</p>

      {/* Form */}
      <form onSubmit={editingTodo ? updateTodo : createTodo} className="todo-form">
        <input
          type="text"
          placeholder="Masukkan judul todo..."
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="todo-input"
        />
        <label>
          <input
            type="checkbox"
            checked={formData.completed}
            onChange={(e) => setFormData({ ...formData, completed: e.target.checked })}
          />
          Selesai
        </label>
        <button type="submit" disabled={loading} className="btn btn-success">
          {editingTodo ? 'Update' : 'Tambah'} Todo
        </button>
        {editingTodo && (
          <button type="button" onClick={() => {
            setEditingTodo(null);
            setFormData({ title: '', completed: false });
          }} className="btn btn-secondary">
            Batal
          </button>
        )}
      </form>

      {/* Error */}
      {error && <div className="error-state"><p>{error}</p></div>}

      {/* Loading */}
      {loading && <div className="loading-badge">Loading...</div>}

      {/* Todo List */}
      <div className="todo-list">
        <h3>Daftar Todos ({todos.length})</h3>
        {todos.length === 0 ? (
          <p className="empty-state">Belum ada todo</p>
        ) : (
          <ul>
            {todos.map(todo => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <div>
                  <strong>{todo.title}</strong>
                  {todo.completed && <span className="badge completed">Selesai</span>}
                </div>
                <div className="todo-actions">
                  <button onClick={() => startEditing(todo)} className="btn btn-sm btn-warning">
                    Edit
                  </button>
                  <button onClick={() => deleteTodo(todo.id)} className="btn btn-sm btn-danger">
                    Hapus
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CRUDOperationsDemo;