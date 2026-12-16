import React from 'react'

import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'

const StudentDetails = ({ user, dlt, handleEdit }) => {
    const [isEditing, setIsEditing] = useState(false)
    const [edit, setEdit] = useState(user.phone);
    const [editName, setEditName] = useState(user.name);
    const handleSave = () => {
        if (!edit.trim() || !editName.trim()) return
        handleEdit(user.id, edit)
        handleEdit(user.id, editName)
        setIsEditing(false)
    }

    const handleCancel = () => {
        handleEdit(user.phone)
        handleEdit(user.editName)
        setIsEditing(false)
    }

    return (



        <div>

            {isEditing ? (
                <div className='flex flex-col  justify-between items-center border border-slate-200 gap-1 p-1'>
                    <input className='rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white' type="text" placeholder='Phone' value={edit} onChange={(e) => setEdit(e.target.value)} />
                    <input className='rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white' type="text" placeholder='Name' value={editName} onChange={(e) => setEditName(e.target.value)} />
                    <button onClick={handleSave} className='bg-green-600 hover:bg-green-400 hover:text-black text-white px-2 rounded-2xl' >Save</button>
                    <button onClick={handleCancel} className='bg-red-500 hover:bg-red-600 hover:text-black text-white px-2 rounded-2xl'>Cancel</button>
                </div>
            ) : (
                <>
                    <Link to={`/student/${user.id}`} className="flex flex-1 flex-col gap-1 ">
                        <span className="font-bold text-slate-900">{user.name}</span>
                        <span className="text-sm text-slate-500">Email: {user.email}</span>
                        <span className="text-xs text-slate-500">Phone: {user.phone}</span>
                    </Link>
                    <button onClick={() => dlt(user.id)} className='bg-blue-500 hover:bg-blue-600  hover:text-black text-white px-2 m-1 rounded-2xl' >delete</button>
                    <button onClick={() => setIsEditing(true)} className='bg-green-600 hover:bg-green-400 hover:text-black text-white px-2 rounded-2xl'>Edit</button>
                </>
            )}
        </div>
    )
}

export default StudentDetails