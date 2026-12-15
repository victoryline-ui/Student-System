import React from 'react'

const Home = () => {
    return (
        <>
            <h1 className='font-bold font-serif text-4xl m-2'>Hellow Admin!!</h1>

            <div className='flex flex-row gap-3 justify-center m-2 '>
                <div className='border border-slate-200 rounded-2x1 p-3 rounded-2xl bg-white'>
                    <h2 className='font-serif text-2xl font-bold'>Total Enrolled Students</h2>

                    <span>124</span>
                </div>

                <div className='border border-slate-200 rounded-2x1 p-3 rounded-2xl  bg-white'>
                    <h2 className='font-serif text-2xl font-bold'>Acitve Course</h2>
                    <span>5 programs</span>
                </div>

                <div className='border border-slate-200 rounded-2x1 p-3 rounded-2xl  bg-white'>
                    <h2 className='font-serif text-2xl font-bold'>Pending Submisions</h2>
                    <span>20 Students</span>
                </div>
            </div>

            <div className='flex flex-row gap-2 justify-evenly items-center  '>

                <div className=' border border-slate-200  p-3 rounded-2xl flex-1 bg-white w-2xl py-9'>

                    <h3 className='text-center font-serif text-2xl font-bold  '>School Announcements & Calendar</h3>

                    <div className='flex flex-col border border-slate-200  '>
                        <span className='font-medium'>Midterm Examination Period</span>
                        <span>Be Ready for you'r midterm exam!</span>
                    </div>

                </div>

                <div className='flex flex-col border border-slate-200 rounded-2x1 p-3 rounded-2xl flex-1 bg-white'>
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