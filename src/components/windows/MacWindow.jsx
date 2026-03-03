import React from 'react'
import { Rnd } from "react-rnd";
import './windows.scss'
const MacWindows = ({children,width='30vw' ,height='40vh',windowName, setwindowsState }) => {
  return (
     <Rnd
           default={{
                width: width,
                height: height,
                x: 300,
                y: 200
            }}
     >
         <div className='window'>
         <div className="nav">
            <div className="dots">
                 <div
                      onClick={()=>{ setwindowsState((state)=>({...state,[windowName]:false}))}}
                    className="dot red"></div>
               <div className="dot yellow"></div>  
               <div className="dot green"></div>
          </div>
          <div className="title"><p>sandeep manral -zsh</p></div>
         </div>
              <div className="main-content">
                 {children}
               </div>
         </div>
   </Rnd>
  )
}

export default MacWindows
