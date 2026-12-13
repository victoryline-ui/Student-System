import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Student from './pages/Student'
import StudentDetails from './StudentDetails'
import StudentDetail from './StudentDetail'

function App() {
  return (
    <div className='min-h-screen bg-slate-100'>

      <nav className='p-2 bg-white border border-slate-200 text-black flex justify-end gap-2'>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/student">Student</Link>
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