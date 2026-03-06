import React from 'react'
import './dock.scss'


const Doc = ({ windows, setWindows }) => {
return (
    <footer className='dock'>

        <div onClick={()=>{window.open('https://calendar.google.com/calendar/r')}}
        className="icon calender">
            <img src="/doc-icons/calender.svg" alt="" />
        </div>

        <div onClick={()=>{setWindows({...windows, github: true})}} className="icon github">
            <img src="/doc-icons/github.svg" alt="" />
        </div>

        <div onClick={()=>{setWindows({...windows, link: true})}} className="icon link">
            <img src="/doc-icons/link.svg" alt="" />
        </div>

        <div 
        onClick={()=>{window.open('mailto:anikate955@gmail.com')}} className="icon mail">
            <img src="/doc-icons/mail.svg" alt="" />
        </div>

        <div onClick={()=>{setWindows({...windows, note: true})}} className="icon note">
            <img src="/doc-icons/note.svg" alt="" />
        </div>

        <div onClick={()=>{setWindows({...windows, resume: true})}} className="icon pdf">
            <img src="/doc-icons/pdf.svg" alt="" />
        </div>

        <div onClick={()=>{setWindows({...windows, spotify: true})}} className="icon spotify">
            <img src="/doc-icons/spotify.svg" alt="" />
        </div>

        <div onClick={()=>{setWindows({...windows, cli: true})}} className="icon cli">
            <img src="/doc-icons/cli.svg" alt="" />
        </div>
    </footer>
)
}

export default Doc
