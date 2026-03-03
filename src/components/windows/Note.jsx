import React, { useEffect, useState } from 'react'
import './notes.scss'
import MacWindows from './MacWindow'


const Note = ({windowName,setwindowsState}) => {
  const [markdown, setmarkdown] = useState(null)
 
  useEffect(() => {
    fetch("/note.txt")  
      .then(response => response.text())
      .then(data=> setmarkdown(data))
  },[])
  return (
    <div>
      <MacWindows  windowName={windowName} setwindowsState={setwindowsState}>
        <div className="note-window">
          <pre>
            {markdown}
        </pre>
         </div>
      </MacWindows>
    </div>
  )
}

export default Note

