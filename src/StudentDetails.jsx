import React from 'react'

import { Link, useParams } from 'react-router-dom'


const StudentDetails = ({ user, dlt }) => {


    return (
        <div>
            <Link to={`/student/${user.id}`} className="flex flex-1 flex-col gap-1 ">
                <span className="font-bold text-slate-900">{user.name}</span>
                <span className="text-sm text-slate-500">Email: {user.email}</span>
                <span className="text-xs text-slate-500">Phone: {user.phone}</span>
            </Link>
            <button onClick={() => dlt(user.id)} className='bg-blue-500 hover:bg-blue-600  hover:text-black text-white px-2' >delete</button>
        </div>
    )
}

export default StudentDetails