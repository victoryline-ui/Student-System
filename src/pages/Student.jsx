import React from 'react'
import { useEffect, useState } from 'react'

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

                <div className=' border border-gray-300'>
                    <ul >
                        {filtered.length === 0 ? (
                            <p>No Student Found</p>
                        ) : 
                                filtered.map((user) => (

                                    <li className=' border border-gray-200 p-3 px-15' key={user.id}>{user.name}</li>
                                ))
                            
                        }
                    </ul>
                </div>
            </div>


        </>
    )
}

export default Student