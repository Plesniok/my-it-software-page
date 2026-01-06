import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { DashboardDemoPage } from './pages/DashboardDemoPage'
import { HomePage } from './pages/HomePage'
import { MusicDemoPage } from './pages/MusicDemoPage'
import { PortalDemoPage } from './pages/PortalDemoPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/demo/my-music" element={<MusicDemoPage />} />
        <Route path="/demo/dashboard-iot" element={<DashboardDemoPage />} />
        <Route path="/demo/portal-self-service" element={<PortalDemoPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
