
import { Navigate, Route, Routes } from 'react-router-dom'
import { ThemeToggle } from './componenets/common/ThemeToggle'
import MainLayout from './componenets/layout/MainLayout'
import Dashboard from './features/dashboard/Dashboard'
import VideoDetails from './features/youtube/VideoDetails'
import Login from './features/auth/Login'



function App() {
 

  return (
   <>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route  element={<MainLayout/>}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login/>}/>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/youtube/videos/:videoId" element={<VideoDetails/>} />
          <Route path="/youtube" element={<h2>YouTube Workspace</h2>} />

        </Route>
      </Routes>
      
  
   </>
  )
}

export default App
