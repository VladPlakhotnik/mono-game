import { Route, Routes } from 'react-router'

import {
  Home,
  Calendar,
  TaskManager,
  Shop,
  Games,
  Board,
  AvatarBuilder,
} from './pages'
import { Layout } from './layout/Layout'
import { BunkerGame } from './components/BunkerGame'
import { Bunker } from './pages/Bunker/Bunker'

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route path='home' element={<Home />} />
        <Route path='task-manager' element={<TaskManager />} />
        <Route path='task-manager/:id' element={<Board />} />
        <Route path='calendar' element={<Calendar />} />
        <Route path='shop' element={<Shop />} />
        <Route path='games' element={<Games />} />
      </Route>
      <Route path='bunker-3d' element={<BunkerGame />} />
      <Route path='avatar-builder' element={<AvatarBuilder />} />
      <Route path='bunker' element={<Bunker />} />
    </Routes>
  )
}
