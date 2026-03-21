import './styles/index.css'

import AppRouter from './routes'
import { NoteProvider } from './contexts/NoteContext'

const App = () => {
  return (
    <NoteProvider>
      <AppRouter></AppRouter>
    </NoteProvider>
  )
}

export default App
