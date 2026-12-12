import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Student from './pages/Student'

function App() {
  return (
    <div>

      <nav className='p-2 bg-purple-300 flex justify-end gap-2 text-white'>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/student">Student</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path='/student' element={<Student />} />
      </Routes>
    </div>
  )
}

export default App