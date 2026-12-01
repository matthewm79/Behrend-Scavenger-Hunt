import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Dashboard } from './views/user/Dashboard'
import { AccountSettings } from './views/user/AccountSettings'
import { HuntDetailsView } from './views/user/HuntDetailsView'
import { HuntListView } from './views/user/HuntListView'
import { LoginPage } from './views/user/LoginPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<AccountSettings />} />
        <Route path="/hunts" element={<HuntListView />} />
        <Route path="/hunts/:huntId" element={<HuntDetailsView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
