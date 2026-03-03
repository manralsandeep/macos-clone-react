import React from 'react'
import '../components/dock.scss'
import { resume } from 'react-dom/server'

const Dock = ({setwindowsState}) => {
  return (
       <footer>
      <div
          onClick={()=>{setwindowsState((state)=>({...state,github:true}))}}
        className="icon github"><img src="/doc-icons/github (1).svg" alt="" /></div>
          <div 
          
          onClick={()=>{setwindowsState((state)=>({...state,note:true}))}}
          className="icon note"><img src="/doc-icons/note (1).svg" alt="" /></div>
          <div 
          
          onClick={()=>{setwindowsState((state)=>({...state,resume:true}))}}
          className="icon pdf"><img src="/doc-icons/pdf (1).svg" alt="" /></div>
         <div 
         
            onClick={()=>{window.open("https://calendar.google.com/", "_blank")}}
         className="icon calender"><img src="/doc-icons/calender (1).svg" alt="" /></div>
           <div 
           
           onClick={()=>{setwindowsState((state)=>({...state,spotify:true}))}}
           className="icon spotify"><img src="/doc-icons/spotify (1).svg" alt="" /></div>
          <div 
            onClick={()=>{{window.open("mailto:manrals929@gmail.com"e)}}}
          className="icon mail"><img src="/doc-icons/mail (1).svg" alt="" /></div>
          <div 
           onClick={()=>{window.open('https://www.linkedin.com/feed/', "_blank")}}
          className="icon link"><img src="/doc-icons/link (1).svg" alt="" /></div>
          <div 
          
          onClick={()=>{setwindowsState((state)=>({...state,cli:true}))}}
          className="icon cli"><img src="/doc-icons/cli (1).svg" alt="" /></div>

      </footer>
  )
}

export default Dock
