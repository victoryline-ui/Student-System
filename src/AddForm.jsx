import React from 'react'

const AddForm = ({ data, setData, addTitle, setAddTitle, addMessage, addAnnouncement, setAddmessage }) => {
    return (
        <div className='w-full max-w-xs'>
            <form onSubmit={addAnnouncement} className='flex flex-col border border-slate-200 bg-white  shadow-sm p-2 gap-2 px-5  '>
                <input type="text" placeholder='Add Announcement'
                    value={addTitle}
                    onChange={(e) => setAddTitle(e.target.value)}
                    className='rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white' />

                <input type="text" placeholder='Add title a messeage '
                    value={addMessage}
                    onChange={(e) => setAddmessage(e.target.value)}
                    className='rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white' />

                <button type='Submit' className='cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700' >Submit</button>
            </form>
        </div>
    )
}

export default AddForm