import Doc from "./components/Doc"
import './app.scss'
import Navbar from "./components/Navbar"
import GitHub from "./components/windows/GitHub"
import Note from "./components/windows/Note"
import Resume from "./components/windows/Resume"
import Spotify from "./components/windows/Spotify"
import Cli from "./components/windows/Cli"
import { useState } from "react"



const App = () => {
 const [windows, setWindows] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false
 });
  return (
    <main>
      <Navbar/>
      <Doc windows={windows} setWindows={setWindows}/>

      {windows.github && <GitHub windowName="github" setWindows={setWindows} />}
      {windows.note && <Note windowName="note" setWindows={setWindows} />}
      {windows.resume && <Resume windowName="resume" setWindows={setWindows} />}
      {windows.spotify && <Spotify windowName="spotify" setWindows={setWindows} />}
      {windows.cli && <Cli windowName="cli" setWindows={setWindows} />}
    </main>
  )
}

export default App
