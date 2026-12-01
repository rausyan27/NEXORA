
import { Routes, Route } from 'react-router'

import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'

import {
  Chat,
  History,
  Explore,
  Models,
  Preferences,
  Profile,
  Settings,
} from './pages/OtherPages'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>

        <Route path="/" element={<Dashboard />} />

        <Route path="/chat" element={<Chat />} />

        <Route path="/history" element={<History />} />

        <Route path="/explore" element={<Explore />} />

        <Route path="/models" element={<Models />} />

        <Route path="/preferences" element={<Preferences />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/settings" element={<Settings />} />

      </Route>
    </Routes>
  )
}