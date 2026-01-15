import { BrowserRouter, Routes, Route } from 'react-router';
import Calculator from './pages/Calculator';

function App() {

  return (
    <>
      <BrowserRouter>        
        <Routes>
          <Route path="/calculator" element={<Calculator />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
