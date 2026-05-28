import { useState } from 'react'
import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState(1)

  return (
    <div className="app-layout">
      <LeftPanel activeSection={activeSection} setActiveSection={setActiveSection} />
      <div className="right-col-outer">
        <RightPanel />
      </div>
    </div>
  )
}

export default App
