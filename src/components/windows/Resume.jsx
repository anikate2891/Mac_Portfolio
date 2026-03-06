import React from 'react'
import MacWindow from './MacWindow'
import './resume.scss'

const Resume = ({windowName, setWindows}) => {
  return (
    <MacWindow windowName={windowName} setWindows={setWindows}>
        <div className='resume-window'>
            <embed src="./Resume.pdf" frameborder="0"></embed>
        </div>
    </MacWindow>
  )
}

export default Resume
