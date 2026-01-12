import React, { useState } from "react";
import { useTodo } from "../context";

function TodoAdd() {
    const [todo,setTodo]=useState("")
    const {addTodo}=useTodo();
  return (
    <div className="w-lg flex items-stretch">
      <input
        type="text"
        placeholder="Write your todo"
        className="flex-1 px-3 py-2 rounded-l-lg border-none outline-none"
        onChange={(e)=>setTodo(e.target.value)}
        value={todo}
      />
      <button className="bg-green-400 px-4 py-2 rounded-r-lg" onClick={()=>{addTodo(todo)
        setTodo("")
      }}>
        Add
      </button>
    </div>
  );
}

export default TodoAdd;
