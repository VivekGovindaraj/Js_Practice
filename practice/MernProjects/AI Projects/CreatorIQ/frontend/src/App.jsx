
import { Navigate, Route, Routes } from 'react-router-dom'
import { ThemeToggle } from './componenets/common/ThemeToggle'
import MainLayout from './componenets/layout/MainLayout'
import Dashboard from './features/dashboard/Dashboard'


function App() {
 

  return (
   <>
    <MainLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      
    </MainLayout>
   </>
  )
}

export default App
