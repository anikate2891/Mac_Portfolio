import React from 'react'
import MacWindow from './MacWindow'
import Terminal from 'react-console-emulator'
import './cli.scss'

const Cli = ({windowName, setWindows}) => {
    const commands = {
        about: {
            description: 'Display a short portfolio bio.',
            usage: 'about',
            fn: () => 'Hi, I am Anikate. Frontend developer crafting clean and interactive web experiences.'
        },
        skills: {
            description: 'List core frontend skills.',
            usage: 'skills',
            fn: () => 'React, JavaScript (ES6+), SCSS, Tailwind CSS, GSAP, Responsive UI, Git/GitHub'
        },
        projects: {
            description: 'Show dummy featured projects.',
            usage: 'projects',
            fn: () => [
                '1. DevDock - Productivity dashboard UI',
                '2. PixelCart - E-commerce frontend concept',
                '3. Motionfolio - Animated personal portfolio',
                '4. MacDesk Clone - Desktop-like React interface'
            ].join('\n')
        },
        contact: {
            description: 'Display contact info.',
            usage: 'contact',
            fn: () => 'Email: hello@anikate.dev | Location: India | Availability: Open for freelance'
        },
        social: {
            description: 'List social links.',
            usage: 'social',
            fn: () => [
                'GitHub  : github.com/anikate',
                'LinkedIn: linkedin.com/in/anikate',
                'X       : x.com/anikate'
            ].join('\n')
        },
        resume: {
            description: 'Resume status message.',
            usage: 'resume',
            fn: () => 'Resume download will be available soon. Use contact command for direct request.'
        },
        theme: {
            description: 'Show active portfolio theme.',
            usage: 'theme',
            fn: () => 'Theme: MacOS-inspired minimal desktop with terminal interactions.'
        },
        echo: {
            description: 'Echo a passed string.',
            usage: 'echo <string>',
            fn: (...args) => args.join(' ')
        }
    }

    const welcomeMessage = [
        'Welcome to Anikate\'s Portfolio CLI',
        'Type "help" to view all commands.',
        '',
        'Quick commands: about | skills | projects | contact | social | resume | theme'
    ].join('\n')

  return (
   <MacWindow windowName={windowName} setWindows={setWindows}>
    <div className="cli-window">
                <Terminal commands={commands}
                welcomeMessage={welcomeMessage}
        promptLabel={'me@React:~$'}
        />
    </div>
   </MacWindow>
  )
}

export default Cli
