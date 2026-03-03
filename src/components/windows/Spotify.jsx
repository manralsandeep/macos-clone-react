import React from 'react'
import MacWindows from './MacWindow'
import './spotify.scss'
const Spotify = ({  setwindowsState,windowName }) => {
  return (
      <MacWindows height='60vh' width='30vw'  windowName={windowName} setwindowsState={setwindowsState}>
          <div className='spotify-window'>
                 <iframe data-testid="embed-iframe" 
                src="https://open.spotify.com/embed/playlist/37i9dQZF1DX14CbVHtvHRB?utm_source=generator&theme=0"
                 width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
          </div>
  </MacWindows>
  )
}

export default Spotify
