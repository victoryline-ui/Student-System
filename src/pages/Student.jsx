import React from 'react'
import { useEffect, useState } from 'react'
import StudentDetails from '../StudentDetails'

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



    return (
        <>

            <div className='flex flex-col items-center justify-center min-h-screen gap-4'>
                <input
                    type="text" placeholder='Search Student' value={search} onChange={(e) => setSeacrh(e.target.value)} />

                <div className=' border border-slate-200 p-5'>
                    <ul >
                        {filtered.length === 0 ? (
                            <p>No Student Found</p>
                        ) :
                            filtered.map((user) => (

                                <StudentDetails className=' border border-gray-200 p-3 px-15 text-slate-900' user={user} key={user.id} />

                            ))

                        }
                    </ul>
                </div>
            </div>


        </>
    )
}

export default Student