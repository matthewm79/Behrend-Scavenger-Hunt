import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AccountSettings } from './views/user/AccountSettings'
import { HuntListView } from './views/user/HuntListView'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AccountSettings />} />
        <Route path="/hunts" element={<HuntListView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
