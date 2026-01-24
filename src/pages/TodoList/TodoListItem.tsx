import { useState } from "react";
import Button from "./components/Button";
import Checkbox from "./components/Checkbox";
import Input from "./components/Input";

export default function TodoListItem({ 
  todo, toggleTodo, deleteTodo, modifyTodo,
}: { 
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  modifyTodo: (id: number, title: string) => void;
}) {
  const [isModify, setIsModify] = useState(false);
  const [modifyTitle, setModifyTitle] = useState('');

  // 수정 버튼 클릭시 수정모드 전환
  const modifyHandler = () => {
    setIsModify((modify) => !modify);
    setModifyTitle(modifyTitle === '' ? todo.title : modifyTitle);
    if (modifyTitle.trim() != '' && modifyTitle != todo.title) {
      modifyTodo(todo.id, modifyTitle);
    }
  };

  return (
    // 할일 완료되면 .complete 클래스 추가
    <li className={`todo__item ${todo.done && 'complete'}`}>
      {!isModify && (
        <Checkbox 
          type="checkbox" 
          parentClassName="todo__checkbox-group" 
          checked={todo.done}
          onChange={() => toggleTodo(todo.id)}
        >
          {todo.title}
        </Checkbox>
      )}
      
      {isModify && (
        <Input 
          type="text" 
          value={modifyTitle} 
          onChange={(e) => setModifyTitle(e.target.value)}
        />
      )}

      {/* 할일 수정할 때만 노출 */}
      <div>
        <Button onClick={modifyHandler}>
          🖍️
        </Button>
        <Button onClick={() => deleteTodo(todo.id)}>
          ❌
        </Button>
      </div>
    </li>
  );
}