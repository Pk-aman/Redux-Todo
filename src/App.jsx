import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo";
import Todo from "./components/Todo";

function App() {

  return (
    <>
      <p className="read-the-docs">Todo using Redux Toolkit</p>
      <AddTodo />
      <Todo />
    </>
  );
}

export default App;
