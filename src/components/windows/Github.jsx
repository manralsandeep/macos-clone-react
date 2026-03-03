import React from 'react'
import githubdata from '../../assets/github.json'
import './github.scss'
import MacWindows from './MacWindow'

const Gitcard = ({data}) => {
    return <div className='card'>
        <img src={data.image} alt="" />
        <h2>{data.title}</h2>
        <p className='description'>{data.description}</p>
        <div className='tags'>
            {data.tags.map((tag) => {
                return <p className='tag'>{ tag}</p>
            })}
        </div>
        <div className="urls">
            <a href={data.repolink}>Repository</a>
            {data.demoLink && <a href={data.demolink}>Demo link</a>}
           
        </div>
    </div>
}


const Github = ({  setwindowsState,windowName }) => {
  
  
  return (
      
      <MacWindows  setwindowsState={ setwindowsState } windowName={windowName }  >
          <div className='cards'>
                {githubdata.map((data) => {
                    return <Gitcard data={data} />
              })}
         </div>
            
       </MacWindows>
   
  )
}

export default Github
