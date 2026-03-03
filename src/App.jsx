import React, { useState } from 'react'
import './app.scss'
import Dock from './components/Dock'
import Navbar from './components/Navbar'
import Github from './components/windows/Github'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'
import Note from './components/windows/Note'
import Cli from './components/windows/Cli'

const App = () => {

  const [windowsState, setwindowsState] = useState({
    github:false,
    note:false,
    resume:false,
    spotify:false,
    cli: false,
    pdf:true

  })
  return ( 
    <main>
      {windowsState.github && <Github windowName='github'   setwindowsState={setwindowsState} /> }
      <Navbar />
      {windowsState.resume && <Resume windowName='resume'  setwindowsState={setwindowsState} /> }
      {windowsState.spotify&& <Spotify windowName='spotify'  setwindowsState={setwindowsState} /> }
      {windowsState.note && <Note  windowName='note'  setwindowsState={setwindowsState}/> }
      {windowsState.cli &&  <Cli windowName='cli'   setwindowsState={setwindowsState}/> }
       
      <Dock setwindowsState={ setwindowsState} />      
    </main>
  )
}

export default App
