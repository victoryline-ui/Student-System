import React from 'react'

import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'

const StudentDetails = ({ user, dlt, handleEdit }) => {
    const [isEditing, setIsEditing] = useState(false)
    const [edit, setEdit] = useState(user.phone);
    const [editName, setEditName] = useState(user.name);
    const handleSave = () => {
        if (!editTitle.trim()) return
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
                <div>
                    <input type="text" placeholder='Phone' value={edit} onChange={(e) => setEdit(e.target.value)} />
                    <input type="text" placeholder='Name' value={editName} onChange={(e) => setEditName(e.target.value)} />
                    <button onClick={handleSave}>Save</button>
                    <button onClick={handleCancel}>Cancel</button>
                </div>
            ) : (
                <>
                    <Link to={`/student/${user.id}`} className="flex flex-1 flex-col gap-1 ">
                        <span className="font-bold text-slate-900">{user.name}</span>
                        <span className="text-sm text-slate-500">Email: {user.email}</span>
                        <span className="text-xs text-slate-500">Phone: {user.phone}</span>
                    </Link>
                    <button onClick={() => dlt(user.id)} className='bg-blue-500 hover:bg-blue-600  hover:text-black text-white px-2' >delete</button>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                </>
            )}
        </div>
    )
}

export default StudentDetails