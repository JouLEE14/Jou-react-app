import { useState } from "react";
function TodoForm() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input) {
      setTodos([...todos, input]);
      setInput("");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input value={input} onChange={(e) => setInput(e.target.value)} style={{marginLeft:"50rem"}} />
        <button type="submit" style={{marginLeft:"20px"}}>Add</button>
      </form>
      <ul style={{marginLeft:"50rem"}}>
        {todos.map((todo, i) => (
          <li key={i}>{todo}</li>
        ))}
      </ul>
    </>
  );
}
export default TodoForm;
