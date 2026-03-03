import React from 'react'
import MacWindows from './MacWindow'
import './resume.scss'
const Resume = ({  setwindowsState,windowName }) => {
  return (
        <MacWindows  windowName={windowName} setwindowsState={setwindowsState}>
                <div className='resume-window'>
                <embed src="/resume.pdf" />
               </div>
       </MacWindows>
  )
}

export default Resume
