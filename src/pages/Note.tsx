import Header from '../layout/Header'
import Sidebar from '../layout/Sidebar'

import Card from '../components/Card'

import { notes } from '../data/db'
import { useParams } from 'react-router'

function Note() {
  const { id } = useParams()

  const note = notes.find((note) => note.id === Number(id))

  return (
    <div className='min-h-dvh bg-[#141824] text-slate-100'>
      <div className='flex mx-auto'>
        <Sidebar />

        <main className='w-screen'>
          <Header />

          <div className='max-w-6xl mx-auto py-9 px-12'>
            <Card title={note!.title}>
              <h2 className='text-lg font-semibold line-clamp-1 mb-2'>{note!.title}</h2>
              <p className='text-sm text-gray-500 line-clamp-3'>{note!.content}</p>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Note
