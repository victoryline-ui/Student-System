import React from 'react'
import { useState, useEffect } from 'react'

const AddStudent = ({ students, setStudents }) => {

    const [addName, setAddName] = useState("");
    const [addEmail, setAddEmail] = useState("");
    const [addPhone, setAddPhone] = useState("");

    const addstudent = async (e) => {
        e.preventDefault()
        if (!addName.trim() || !addEmail.trim() || !addPhone) {
            alert("Required: please fill out all fields")
            return;
        }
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
        <div className='flex flex-col justify-center items-center  rounded-2xl '>
            <form onSubmit={addstudent} className='flex flex-col border border-slate-200 bg-white  shadow-sm p-2 gap-2 px-5  shadow-sm'>
                <input className='rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white' type="text" placeholder='FullName' value={addName} onChange={(e) => setAddName(e.target.value)} />
                <input className='rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white' type="text" placeholder='Email' value={addEmail} onChange={(e) => setAddEmail(e.target.value)} />
                <input className='rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white' type="number" placeholder='PhoneNumber' value={addPhone} onChange={(e) => setAddPhone(e.target.value)} />
                <button type='Submit' className='bg-blue-500  hover:text-black hover:bg-blue-600 text-white '>Submit</button>
            </form>
        </div>
    )
}

export default AddStudent