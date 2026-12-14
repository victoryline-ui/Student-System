import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Student from './pages/Student'
import StudentDetails from './StudentDetails'
import StudentDetail from './StudentDetail'

function App() {
  return (
    <div className='min-h-screen bg-slate-100'>

      <nav className='p-2 bg-white border border-slate-200 text-black flex justify-end gap-10 '>
        <Link className='hover: hover:text-blue-500 hover:underline' to="/">Home</Link>
        <Link className='hover: hover:text-blue-500 hover:underline' to="/about">About</Link>
        <Link className='hover: hover:text-blue-500 hover:underline' to="/student">Student</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path='/student' element={<Student />} />
        <Route path='/student/:id' element={<StudentDetail />} />
      </Routes>
    </div>
  )
}

export default App