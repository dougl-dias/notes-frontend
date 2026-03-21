import { useNotes } from '../hooks/useNotes'

import Header from '../layout/Header'
import Sidebar from '../layout/Sidebar'
import Filters from '../layout/Filters'

import Card from '../components/Card'

import { NavLink } from 'react-router'

const Home = () => {
  const { notes } = useNotes()

  return (
    <div className='min-h-dvh bg-[#141824] text-slate-100'>
      <div className='flex mx-auto'>
        <Sidebar />

        <main className='w-screen'>
          <Header />

          <div className='max-w-6xl mx-auto py-9 px-12'>
            <Filters />

            <ul className='grid grid-cols-3 gap-4'>
              {notes.map((note) => (
                <li key={note.id}>
                  <NavLink to={`/note/${note.id}`}>
                    <Card className='h-full' title={note.title}>
                      <h2 className='text-lg font-semibold line-clamp-1 mb-2'>{note.title}</h2>
                      <p className='text-sm text-gray-500 line-clamp-3'>{note.content}</p>
                    </Card>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Home
