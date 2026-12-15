import React from 'react'

const AddForm = ({ data, setData, addTitle, setAddTitle, addMessage, addAnnouncement, setAddmessage }) => {
    return (
        <div>
            <form onSubmit={addAnnouncement}>
                <input type="text" placeholder='Add title of Announcement' value={addTitle} onChange={(e) => setAddTitle(e.target.value)} />
                <input type="text" placeholder='Add title a messeage ' value={addMessage} onChange={(e) => setAddmessage(e.target.value)} />
                <button type='Submit'>Submit</button>
            </form>
        </div>
    )
}

export default AddForm