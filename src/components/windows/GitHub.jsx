import React from 'react'
import MacWindow from './MacWindow'
import GitHubData from '../../assets/github.json'
import './github.scss'


const GitCard = ({image, title, description, tag, repolink, demolink }) => {
return (
    <div className="card">
        <img src={image} alt={title} />
        <h3>{title}</h3>
        <p>{description}</p>

        <div className='tags'>
            {tag.map((t, i) => (
            <span key={i}>{t}</span>
            ))}
        </div>

        <div className='url'>
            <a href={repolink}>Repo</a>
            <a href={demolink}>Demo</a>
        </div>
    </div>
    )
}

const GitHub = ({windowName, setWindows }) => {
  return (
    <MacWindow windowName={windowName} setWindows={setWindows}>
        <div className="cards">
            {GitHubData.map((project) => {
                return <GitCard key={project.id} {...project} />
            })}
        </div>
    </MacWindow>
  )
}

export default GitHub
