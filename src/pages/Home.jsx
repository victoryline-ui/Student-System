import React from 'react'
import { useState } from 'react'
import AddForm from '../AddForm'
import StudentDetails from '../StudentDetails'

const Home = ({ students, setStudents }) => {
    const [data, setData] = useState([])
    const [addTitle, setAddTitle] = useState("")
    const [addMessage, setAddmessage] = useState("")

    const addAnnouncement = (e) => {
        e.preventDefault()
        if (!addTitle.trim() || !addMessage.trim()) return;

        const addObject = {
            id: Date.now(),
            title: addTitle,
            message: addMessage
        }

        setData([...data, addObject])

        setAddTitle("")
        setAddmessage("")
    }



    return (
        <>
            <span className='font-bold font-serif text-4xl m-2'>Hello Admin!</span>
            <div className='flex  justify-center '>
                <AddForm data={data} setData={setData} addTitle={addTitle} setAddTitle={setAddTitle} setAddmessage={setAddmessage} addMessage={addMessage} addAnnouncement={addAnnouncement} />
            </div>

            <div className='flex flex-row gap-3 justify-center m-2 '>
                <div className='border border-slate-200 rounded-2x1 p-3 rounded-2xl bg-white shadow-sm'>
                    <h2 className='font-serif text-2xl font-bold'>Total Enrolled Students</h2>

                    <span>{students.length}</span>
                </div>

                <div className='border border-slate-200 rounded-2x1 p-3 rounded-2xl  bg-white shadow-sm'>
                    <h2 className='font-serif text-2xl font-bold'>Active Courses</h2>
                    <span>5 programs</span>
                </div>

                <div className='border border-slate-200 rounded-2x1 p-3 rounded-2xl  bg-white shadow-sm'>
                    <h2 className='font-serif text-2xl font-bold'>Pending Submissions</h2>
                    <span>20 Students</span>
                </div>
            </div>

            <div className='flex flex-row gap-2 justify-evenly items-center  '>

                <div className=' border border-slate-200  p-3 rounded-2xl flex-1 bg-white w-2xl py-9 shadow-sm'>

                    <h3 className='text-center font-serif text-2xl font-bold  '>School Announcements & Calendar</h3>


                    <div className='flex flex-col border border-slate-200   '>
                        {data.map((item) => (
                            <div key={item.id} className='flex flex-col border border-slate-200 p-2 '>
                                <span className='font-medium'>{item.title}</span>
                                <span>{item.message}</span>
                            </div>
                        ))}
                    </div>

                    <div className='flex flex-col border border-slate-200 p-2'>
                        <span className='font-medium'>Midterm Examination Period</span>
                        <span>Be Ready for you'r midterm exam!</span>
                    </div>




                </div>

                <div className='flex flex-col border border-slate-200 rounded-2x1 p-3 rounded-2xl flex-1 bg-white shadow-sm'>
                    <h2 className='font-serif text-2xl font-bold'>Recently Add Students</h2>
                    <span>VictoryLine V bronola</span>
                    <span>Angels salac Isidro</span>
                    <span>Uzumaki Naruto</span>
                    <span>Delacruz Degusman</span>
                </div>
            </div>
        </>
    )
}

export default Home