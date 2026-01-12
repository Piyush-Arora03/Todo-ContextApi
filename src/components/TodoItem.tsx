import React, { useEffect, useState } from "react";
import { useTodo } from "../context";
type Todo = {
  id: number;
  text: string;
  completed: boolean;
};
function TodoItem({ todo }: { todo: Todo }) {
  const { toggleTodo, deleteTodo, updateTodo } = useTodo(); 
  const [checked, setChecked] = useState(false); 
  const [edit,setEdit]=useState(false);
  const [modifiedTodo,setModifiedTodo]=useState("")

  return (
    <div
      className={`rounded-lg shadow-md justify-between flex items-center ${
        !checked ? "bg-amber-300" : "bg-green-300"
      } py-2 w-lg`}
    >
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          className="ml-2"
          checked={checked}
          onChange={(e) =>{ setChecked(e.target.checked)
            toggleTodo();
          }}
        />
        {
          !edit
          ?<span>{todo.text}</span>
          :<input className="outline-none border-none" 
          value={modifiedTodo}
          onChange={(e)=>setModifiedTodo(e.target.value)}/>
        }
      </div>

      <div className="flex items-center gap-2">
        <button className="bg-red-500 text-white px-3 py-1 rounded-lg mr-2 hover:bg-red-700 transition-colors duration-200"
        onClick={()=>deleteTodo(todo.id)}>
          Delete
        </button>
        <button className={`bg-blue-500 text-white px-3 py-1 rounded-lg mr-2 hover:bg-blue-700 transition-colors duration-200`} disabled={checked}
        onClick={()=>
          {console.log("button clicked")
            !edit?setModifiedTodo(todo.text):updateTodo(todo.id,modifiedTodo)
          setEdit((prev)=>!prev)}
        }>
          {!edit?"EDIT":"SAVE"}
        </button>
      </div>
    </div>
  );
}

export default TodoItem;