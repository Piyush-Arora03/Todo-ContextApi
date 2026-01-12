import { useContext, createContext } from "react";
type Todo = {
    id: number,
    text: string,
    completed: boolean
}

export const TodoContext = createContext<any>({
    todos: [] as Todo[],
    addTodo: (todo: Todo) => { },
    updateTodo: (id: number, todo: Todo) => { },
    deleteTodo: (id: number) => { },
    toggleTodo: (id: number) => { }
});

export const useTodo = () => {
    return useContext(TodoContext);
}

export const TodoProvider = TodoContext.Provider;