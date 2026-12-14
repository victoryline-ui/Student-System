import React from 'react'
import { useState, useEffect } from 'react'

const AddStudent = ({ students, setStudents }) => {

    const [addName, setAddName] = useState("");
    const [addEmail, setAddEmail] = useState("");
    const [addPhone, setAddPhone] = useState("");

    const addstudent = async (e) => {
        e.preventDefault()
        if (!addName.trim() || !addEmail.trim() || !addPhone) alert("Required: please fill out all fields")
        const res = await fetch(`https://jsonplaceholder.typicode.com/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: addName, email: addEmail, phone: addPhone })
        })
        const data = await res.json();

        setStudents([data, ...students])

        setAddName("")
        setAddEmail("")
        setAddPhone("")
    }


    return (
        <div className='flex flex-col justify-center items-center '>
            <form onSubmit={addstudent} className='border border-slate-200 rounded-2x1 p-2 '>
                <input type="text" placeholder='FullName' value={addName} onChange={(e) => setAddName(e.target.value)} />
                <input type="text" placeholder='Email' value={addEmail} onChange={(e) => setAddEmail(e.target.value)} />
                <input type="number" placeholder='PhoneNumber' value={addPhone} onChange={(e) => setAddPhone(e.target.value)} />
                <button type='Submit' className='bg-blue-500  hover:text-black hover:bg-blue-600 text-white '>Submit</button>
            </form>
        </div>
    )
}

export default AddStudent