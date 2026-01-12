import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './context'
import TodoItem from './components/TodoItem'
import TodoAdd from './components/TodoAdd'

type Todo = {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [todos,setTodos]= useState<Todo[]>([]);

const addTodo = (todo: string) => {
  setTodos((prev) => [{
        text: todo,
        id: Date.now(),
        completed: false,
      },
      ...prev,
    ]);
};

  const updateTodo=(id:number,todo:string)=>{
    setTodos(todos.map(t=>t.id===id?{...t,text:todo} as Todo:t));
  }

  const deleteTodo=(id:number)=>{
    setTodos(todos.filter(t=>t.id!==id));
  }
  
  const toggleTodo=(id:number)=>{
    console.log("toogle is called");
    setTodos(todos.map(t=>t.id===id?{...t,completed:!t.completed}:t));
  }

  useEffect(()=>{
    const todos=localStorage.getItem("todos");
    if(todos){
      const parsedTodos=JSON.parse(todos);
      if(parsedTodos.length>0){
        setTodos(parsedTodos);
      }
    }
  },[]);

  useEffect(()=>{
    const stringTodos=JSON.stringify(todos)
    localStorage.setItem("todos",stringTodos);
  },[todos])

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleTodo }}>
      <div className='bg-gray-800 min-h-screen items-center'>
        <div className='flex flex-col items-center justify-center pt-10 text-white gap-2'>
          <h1 className='text-3xl font-bold mb-4'>Manage Your Todos</h1>
          <TodoAdd></TodoAdd>
          {
            todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo}></TodoItem>
            ))
          }
        </div>

      </div>
    </TodoProvider>
  )
}

export default App
