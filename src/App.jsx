import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Student from './pages/Student'
import StudentDetails from './StudentDetails'
import StudentDetail from './StudentDetail'
import { useState, useEffect } from 'react'
function App() {

  const [students, setStudents] = useState([])

  useEffect(() => {
    const fetchStudents = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await res.json()
      setStudents(data)
    }
    fetchStudents()
  }, [])

  return (
    <div className='min-h-screen bg-slate-100'>

      <nav className='p-2 bg-white border border-slate-200 text-black flex justify-end gap-10 shadow-md'>
        <Link className='hover: hover:text-blue-500 hover:underline' to="/">Home</Link>
        <Link className='hover: hover:text-blue-500 hover:underline' to="/about">About</Link>
        <Link className='hover: hover:text-blue-500 hover:underline' to="/student">Student</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home students={students} setStudents={setStudents} />} />
        <Route path="/about" element={<About />} />

        <Route path='/student' element={<Student students={students} setStudents={setStudents} />} />
        <Route path='/student/:id' element={<StudentDetail students={students} />} />
      </Routes>
    </div>
  )
}

export default App