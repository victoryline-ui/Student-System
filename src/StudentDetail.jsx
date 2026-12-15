import React from 'react'
import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const StudentDetail = () => {
    const [students, setStudents] = useState([])
    const { id } = useParams();

    useEffect(() => {
        const studentInfo = async () => {
            const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            const data = await res.json();

            setStudents(data)
        }
        studentInfo();
    }, [id])

    const navigate = useNavigate()

    const location = () => {
        navigate("/student");
    }


    return (
        <div className='flex justify-center items-center min-h-screen flex-col'>
            <div className='border-slate-200 text-slate-900  border gap-2 p-3  bg-white'>
                <h1 className="font-bold text-slate-900">{students.name}</h1>
                <h1 className="text-sm text-slate-800">{students.email}</h1>
                <h1 className="text-sm text-slate-800">{students.phone}</h1>

                <button className='bg-blue-500 hover:bg-blue-600 text-white hover:text-black' onClick={() => location()}>back to Student</button>
            </div>
        </div>
    )
}

export default StudentDetail