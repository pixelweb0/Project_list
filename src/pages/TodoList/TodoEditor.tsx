import { useState } from "react";
import Button from "./components/Button";
import Input from "./components/Input";

export default function TodoEditor({
  addTodo, }: {addTodo: (title: string) => void; }) {
    const [text, setText] = useState('');  // 초기값 빈 문자열
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault(); // 기본 동작 방지
      if (!text.trim()) return;  // 빈 문자열 있으면 종료
      addTodo(text);  //부모 컴포넌트에서 전달받은 함수 실행
      setText('');  // 입력 초기화
    };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <Input type="text" placeholder="Enter Todo List" value={text} onChange={(e) => setText(e.target.value)} />
        <Button type="submit">ADD</Button>
      </div>
    </form>
  )
}