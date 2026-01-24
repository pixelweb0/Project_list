import TodoListItem from "./TodoListItem";
import TodoListItemEmpty from "./TodoListItemEmpty";

export default function TodoList({ 
  todos, toggleTodo, deleteTodo, modifyTodo,
}: { 
  todos: Todo[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  modifyTodo: (id: number, title: string) => void;
 }) {
  return (
    <ul>
      {/* 할일 목록이 없는 경우 */}
      {todos.length === 0 && <TodoListItemEmpty />}

      {/* 할일 목록이 있는 경우 */}
      {todos.length > 0 &&
        todos.map((todo) => (
        <TodoListItem 
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          modifyTodo={modifyTodo}
        />
      ))}
    </ul>
  )
}