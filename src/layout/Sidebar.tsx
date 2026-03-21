import { useNotes } from '../hooks/useNotes'

import Button from '../components/Button'
import SidebarLink from '../components/SidebarLink'

import { BiCategory } from 'react-icons/bi'
import { FaHome, FaTrashAlt } from 'react-icons/fa'

const Sidebar = () => {
  const { notes } = useNotes()

  return (
    <div className='relative w-80 min-h-screen border-r border-white/10 py-4 px-6'>
      <a href='/' className='block text-2xl font-semibold mb-6'>
        Logo
      </a>

      <ul>
        <li>
          <h3 className='font-semibold text-sm text-slate-400/75 mb-2'>Navegação</h3>
        </li>

        <li>
          <SidebarLink to='/home'>
            <span className='flex items-center gap-2'>
              <FaHome />
              Página inicial
            </span>
          </SidebarLink>
        </li>

        <li>
          <SidebarLink to='/category'>
            <span className='flex items-center gap-2'>
              <BiCategory />
              Categorias
            </span>
          </SidebarLink>
        </li>

        <li>
          <hr className='border-white/10 my-5' />
        </li>

        <li>
          <h3 className='font-semibold text-sm text-slate-400/75 mb-2'>Recentes</h3>
        </li>

        {notes.map((note) => (
          <li key={note.id}>
            <SidebarLink to={`/note/${note.id}`}>
              <p className='line-clamp-1'>{note.title}</p>

              <Button
                className='opacity-0 group-hover:opacity-100 transition hover:text-red-400'
                bgColor='transparent'
                isSquare={true}
                size='sm'
                icon={<FaTrashAlt />}
              />
            </SidebarLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Sidebar
