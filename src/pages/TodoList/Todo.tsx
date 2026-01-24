import { useState } from 'react';
import TodoHeader from './TodoHeader';
import TodoEditor from './TodoEditor';
import TodoList from './TodoList';

const Todolist = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (title: string) => {
    setTodos((todos) => [
      ...todos,
      {
        id: new Date().getTime(),
        title,
        done: false,
      },
    ]);
  };

  const toggleTodo = (id: number) => {
    setTodos((todos) =>
      todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } :todo)
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((todos) => todos.filter((todo) => todo.id !== id));
  };

  const modifyTodo = (id: number, title: string) => {
    setTodos((todos) =>
    todos.map((todo) => (todo.id === id ? { ...todo, title } : todo))
    );
  };

  return (
    <div className="todo">
      <TodoHeader />

      {/* 할일 등록 */}
      <TodoEditor addTodo={addTodo} />

      {/* 할일목록 */}
      <TodoList 
        todos={todos} 
        toggleTodo={toggleTodo} 
        deleteTodo={deleteTodo} 
        modifyTodo={modifyTodo}
        />
    </div>
  );
}

export default Todolist