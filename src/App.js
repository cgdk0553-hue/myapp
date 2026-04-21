
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    setTodos([...todos, input]);
    setInput("");
  };

  const deleteTodo = (i) => {
    setTodos(todos.filter((_, index) => index !== i));
  };

  return (
    <div>
      <h1>Todoリスト</h1>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={addTodo}>追加</button>
      <ul>
        {todos.map((todo, i) => (
          <li key={i}>
            {todo}
            <button onClick={() => deleteTodo(i)}>削除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;