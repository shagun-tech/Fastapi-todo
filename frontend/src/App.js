import React, { useState, useEffect } from "react";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // Handle Signup
  const handleSignup = async () => {
    await fetch("http://127.0.0.1:8000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    alert("User signed up! Please login.");
  };

  // Handle Login
  const handleLogin = async () => {
    const res = await fetch("http://127.0.0.1:8000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (data.access_token) {
      setToken(data.access_token);
      localStorage.setItem("token", data.access_token);
    } else {
      alert("Login failed");
    }
  };

  // Fetch Todos
  const fetchTodos = async () => {
    const res = await fetch("http://127.0.0.1:8000/todos", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTodos(data);
  };

  // Add Todo
  const addTodo = async () => {
    await fetch("http://127.0.0.1:8000/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        id: Date.now(),
        title: newTodo,
        completed: false,
      }),
    });
    setNewTodo("");
    fetchTodos();
  };

  useEffect(() => {
    if (token) {
      fetchTodos();
    }
  }, [token]);

  return (
    <div style={{ padding: "20px" }}>
      {!token ? (
        <div>
          <h2>Signup / Login</h2>
          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleSignup}>Signup</button>
          <button onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <div>
          <h2>Todo App</h2>
          <input
            type="text"
            placeholder="New Todo"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button onClick={addTodo}>Add</button>

          <ul>
            {todos.map((t) => (
              <li key={t.id}>
                {t.title} - {t.completed ? "✅" : "❌"}
              </li>
            ))}
          </ul>
          <button
            onClick={() => {
              setToken("");
              localStorage.removeItem("token");
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
