import { Route, Routes } from 'react-router'

import Home from './pages/Home'
import Category from './pages/Category'
import Note from './pages/Note'
import NotFound from './pages/NotFound'

function AppRouter() {
  return (
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/home' element={<Home />}></Route>
      <Route path='/category' element={<Category />}></Route>
      <Route path='/note/:id' element={<Note />}></Route>
      <Route path='/*' element={<NotFound />}></Route>
    </Routes>
  )
}

export default AppRouter
