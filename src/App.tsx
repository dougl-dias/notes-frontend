import Header from './layout/Header'

import Button from './components/Button'
import Card from './components/Card'
import Input from './components/Input'
import Select from './components/Select'

import { FaSearch, FaTrashAlt } from 'react-icons/fa'

import './styles/index.css'

interface Note {
  id: number
  title: string
  content?: string
  color: string
}

const notes: Note[] = [
  {
    id: 1,
    title: 'Aprender React JS',
    content:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dicta fugiat tenetur atque necessitatibus laudantium modi maxime eius officiis dolorem ipsam nobis ratione, est similique quisquam dignissimos animi veniam numquam excepturi.',
    color: 'amarelo'
  },

  {
    id: 2,
    title: 'Aprender React JS',
    color: 'amarelo'
  },
  {
    id: 3,
    title: 'Aprender React JS',
    color: 'amarelo'
  },
  {
    id: 4,
    title: 'Aprender React JS',
    color: 'amarelo'
  },
  {
    id: 5,
    title: 'Aprender React JS',
    color: 'amarelo'
  },
  {
    id: 6,
    title: 'Aprender React JS',
    color: 'amarelo'
  },
  {
    id: 7,
    title: 'Aprender React JS',
    color: 'amarelo'
  },
  {
    id: 8,
    title: 'Aprender React JS',
    color: 'amarelo'
  }
]

function App() {
  return (
    <div className='h-dvh bg-[#141824] text-slate-100'>
      <Header />

      <div className='container grid grid-cols-2 gap-4 max-w-screen-xl mx-auto'>
        <div className='flex flex-col gap-4'>
          <Card>
            <div className='grid grid-cols-8 gap-3'>
              <div className='col-span-full flex gap-2'>
                <div className='w-full'>
                  <Input className='' placeholder='Buscar anotação...' />
                </div>

                <Button icon={<FaSearch />} />
              </div>

              <div className='col-span-3'>
                <Select className='first:text-slate-400'>
                  <option value=''>Categoria</option>
                  <option value='Trabalho'>Trabalho</option>
                  <option value='Estudo'>Estudo</option>
                  <option value='Domesticas'>Domesticas</option>
                </Select>
              </div>

              <div className='col-span-2'>
                <Select className='first:text-slate-400'>
                  <option value=''>Cor</option>
                  <option value=''>Amarelo</option>
                  <option value=''>Verde</option>
                  <option value=''>Azul</option>
                  <option value=''>Rosa</option>
                  <option value=''>Roxo</option>
                </Select>
              </div>

              <div className='col-span-2'>
                <Select>
                  <option value='asc'>Crescente</option>
                  <option value='desc'>Decrescente</option>
                </Select>
              </div>

              <div className='col-span-1'>
                <Select>
                  <option value='8'>8</option>
                  <option value='16'>16</option>
                  <option value='24'>24</option>
                  <option value='32'>32</option>
                </Select>
              </div>
            </div>
          </Card>

          <ul className='flex flex-col gap-4'>
            {notes.map((note) => (
              <li key={note.id}>
                <Card>
                  <div className='flex justify-between'>
                    <h2 className='font-semibold'>{note.title}</h2>
                    <Button
                      bgColor='transparent'
                      icon={<FaTrashAlt />}
                      className='text-red-400 transition hover:text-red-500'
                    />
                  </div>

                  <p className='text-sm text-gray-500 line-clamp-3'>{note.content}</p>
                </Card>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Card>
            <div></div>
          </Card>
        </div>
      </div>
    </div>
  )
}
export default App
