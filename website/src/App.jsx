import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import DisclaimerBanner from './components/DisclaimerBanner.jsx'
import Home from './pages/Home.jsx'
import TypesStages from './pages/TypesStages.jsx'
import Symptoms from './pages/Symptoms.jsx'
import CaregiverTips from './pages/CaregiverTips.jsx'
import GetSupport from './pages/GetSupport.jsx'
import LiveMonitor from './pages/LiveMonitor.jsx'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <DisclaimerBanner />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/types-stages" element={<TypesStages />} />
          <Route path="/symptoms" element={<Symptoms />} />
          <Route path="/caregiver-tips" element={<CaregiverTips />} />
          <Route path="/get-support" element={<GetSupport />} />
          <Route path="/monitor" element={<LiveMonitor />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
