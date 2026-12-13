import React from 'react'

import { Link, useParams } from 'react-router-dom'


const StudentDetails = ({ user }) => {


    return (
        <div>
            <Link to={`/student/${user.id}`} className='hover:bg-slate-200'>{user.name}</Link>
        </div>
    )
}

export default StudentDetails