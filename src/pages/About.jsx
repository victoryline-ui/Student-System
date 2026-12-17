import React from 'react'

const About = () => {
    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
            <h2 className='font-serif text-2xl text-center font-bold m-3'>A simple web dashboard for managing student records and school announcements.</h2>

            <div className='border border-slate-200 flex  justify-between items-center flex-col rounded-2xl bg-white shadow-sm p-2'>
                <h1 className='font-bold text-xl text-slate-900 mb-2'>Project Overview</h1>
                <span>I built this simple website to practice my skills, improve my logic, and develop my independent coding abilities.</span>
            </div>

            <div className='flex flex-row justify-between items-center'>
                <div className='flex  flex-col border border-slate-200 p-5 m-3 rounded-2xl bg-white shadow-sm'>
                    <h1 className='font-bold text-xl text-slate-900 mb-2'>Key Features</h1>
                    <span>Add, Edit & Delete</span>
                    <span>Real Time Search</span>
                    <span>Dynamic Announcemnts</span>
                    <span>Maste-Details Routing</span>
                </div>

                <div className='flex  flex-row flex-wrap gap-2 border border-slate-200 bg-white p-5 m-3 shadow-sm rounded-2xl'>

                    <h1 className='font-bold text-xl text-slate-900 mb-2 ' >Tech Stack</h1>
                    <img className='w-12 h-12 object-contain' src="https://reactnative.dev/img/logo-share.png" alt="React" />
                    <img className='w-12 h-12 object-contain' src="https://tse4.mm.bing.net/th/id/OIP.ZWJw9kJQn1Jq_P5tVfvcTgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
                    <img className='w-12 h-12 object-contain' src="https://cdn.pixabay.com/photo/2022/01/30/13/33/github-6980894_640.png" alt="" />
                </div>
            </div>

            <div className='mt-auto flex flex-col items-center text-center text-slate-500 text-sm pt-6 '>
                <h1>developed by : Victoryline V Bronola</h1>
                <h2>version 1.0 | 12-17-2026</h2>
            </div>
        </div>
    )
}

export default About