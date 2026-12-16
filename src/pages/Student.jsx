import React from 'react'
import { useEffect, useState } from 'react'
import StudentDetails from '../StudentDetails'
import AddStudent from '../AddStudent'

const Student = () => {
    const [students, setStudents] = useState([])
    const [search, setSeacrh] = useState("")


    useEffect(() => {
        const studentInfo = async () => {
            const res = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await res.json();

            setStudents(data)
        }
        studentInfo();
    }, [])

    const filtered = students.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()))

    const dlt = async (selectId) => {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${selectId}`, {
            method: "DELETE",
        })
        setStudents(students.filter((item) => item.id !== selectId))

    }

    const handleEdit = async (id, newPhone, newName) => {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phone: newPhone, name: newName })
        })

        setStudents(students.map((item) => item.id === id ? { ...item, phone: newPhone } : item))

    }





    return (
        <>
            <h1 className='text-4xl font-serif text-center  py-3'>Student Management</h1>

            <div>

                <AddStudent setStudents={setStudents} students={students} />

            </div>
            <div className='flex flex-col items-center justify-center min-h-screen gap-4 '>
                <input
                    type="text" placeholder='Search Student' value={search} onChange={(e) => setSeacrh(e.target.value)} className='border border-gray-200 p-2 rounded-2xl ' />

                <div className=' border border-slate-200 p-5  bg-white w-90'>
                    <ul >
                        {filtered.length === 0 ? (
                            <p>No Student Found</p>
                        ) :
                            filtered.map((user) => (

                                <StudentDetails className=' border border-gray-200 p-3 px-15 text-slate-900 ' dlt={dlt} user={user} key={user.id} handleEdit={handleEdit} />

                            ))

                        }
                    </ul>
                </div>
            </div>


        </>
    )
}

export default Student