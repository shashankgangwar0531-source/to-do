import { useState } from "react";

const TodoForm = ({ fetchTodos }) => {
  const [title, setTitle] = useState("");

  const addTodo = async () => {
    await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token")
      },
      body: JSON.stringify({ title })
    });

    setTitle("");
    fetchTodos();
  };

  return (
    <>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={addTodo}>Add</button>
    </>
  );
};

export default TodoForm;