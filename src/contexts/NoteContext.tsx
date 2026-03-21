import axios from 'axios'
import { createContext, useEffect, useState } from 'react'

export type NoteColor = 'blue' | 'purple' | 'green' | 'yellow' | 'pink' | 'red' | 'orange' | 'gray' | 'indigo' | 'teal'

export interface NoteProps {
  id: number
  title: string
  content: string
  color: NoteColor
}

interface NoteContextProps {
  notes: NoteProps[]
}

const NoteContext = createContext<NoteContextProps | null>(null)

const NoteProvider = ({ children }: { children: React.ReactNode }) => {
  const [notes, setNotes] = useState<NoteProps[]>([])

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const { data } = await axios.get<NoteProps[]>('http://localhost:5000/notes')
        setNotes(data)
      } catch (error) {
        console.log(error)
      }
    }

    fetchNotes()
  }, [])

  return (
    <NoteContext.Provider value={{ notes }}>
      <>{children}</>
    </NoteContext.Provider>
  )
}

export { NoteContext, NoteProvider }
