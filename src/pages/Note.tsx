import { useEffect, useState } from 'react'
import { useParams } from 'react-router'

import axios from 'axios'

import type { NoteProps } from '../contexts/NoteContext'

import Header from '../layout/Header'
import Sidebar from '../layout/Sidebar'
import TextareaAutosize from 'react-textarea-autosize'

type FindNoteById = (id: number) => void

const Note = () => {
  const { id } = useParams()

  const [title, setTitle] = useState<string>('')
  const [content, setContent] = useState<string>('')

  useEffect(() => {
    const findNoteById: FindNoteById = async (id) => {
      try {
        const { data } = await axios.get<NoteProps>(`http://localhost:5000/notes/${id}`)

        if (data) {
          setTitle(data.title)
          setContent(data.content)
        }
      } catch (error) {
        console.log(error)
        return null
      }
    }

    if (id) {
      findNoteById(Number(id))
    }
  }, [id])

  return (
    <div className='bg-[#141824] text-slate-100'>
      <div className='flex mx-auto'>
        <Sidebar />

        <main className='w-screen'>
          <Header />

          <div className='max-w-6xl mx-auto py-9 px-12'>
            <TextareaAutosize
              className='block text-5xl font-semibold w-full bg-transparent border-b border-white/10 py-6 px-8 outline-none resize-none'
              placeholder='Título...'
              minRows={1}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <TextareaAutosize
              className='block text-base font-normal w-full bg-transparent py-6 px-8 outline-none overflow-hidden resize-none'
              placeholder='Conteúdo da anotação...'
              minRows={24}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Note
