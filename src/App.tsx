import { BrowserRouter, Routes, Route } from 'react-router';
import Calculator from './pages/Calculator/Calculator';
import Todo from './pages/TodoList/Todo';

function App() {

  return (
    <>
      <BrowserRouter>        
        <Routes>
          <Route path="/Calculator" element={<Calculator />} />
          <Route path="/TodoList" element={<Todo />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
