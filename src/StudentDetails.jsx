import React from 'react'

import { Link, useParams } from 'react-router-dom'


const StudentDetails = ({ user, dlt }) => {


    return (
        <div>
            <Link to={`/student/${user.id}`} className='hover:bg-slate-200 flex '>{user.name}{" "}{user.name}{" "}{user.phone}</Link>
            <button onClick={() => dlt(user.id)} className='bg-blue-500 hover:bg-blue-600 text-white ' >delete</button>
        </div>
    )
}

export default StudentDetails