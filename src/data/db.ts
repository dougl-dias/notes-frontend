type NoteColor = 'blue' | 'purple' | 'green' | 'yellow' | 'pink' | 'red' | 'orange' | 'gray' | 'indigo' | 'teal'

interface Note {
  id: number
  title: string
  content?: string
  color: NoteColor
}

interface Note {
  id: number
  title: string
  content?: string
  color: NoteColor
}

export const notes: Note[] = [
  {
    id: 1,
    title: 'Planejar semana',
    content: 'Organizar tarefas da semana e definir prioridades do projeto.',
    color: 'blue'
  },
  {
    id: 2,
    title: 'Estudar React Router',
    content: 'Entender Data Mode, loaders e navegação avançada.',
    color: 'purple'
  },
  {
    id: 3,
    title: 'Ajustar layout do dashboard',
    content: 'Melhorar responsividade e alinhar sidebar com o conteúdo.',
    color: 'green'
  },
  {
    id: 4,
    title: 'Criar componente Modal',
    content: 'Implementar modal reutilizável com Tailwind e animação.',
    color: 'yellow'
  },
  {
    id: 5,
    title: 'Refatorar componentes',
    content: 'Padronizar Button, Input e Card para um design system.',
    color: 'pink'
  },
  {
    id: 6,
    title: 'Configurar API',
    content: 'Integrar backend com frontend usando fetch/axios.',
    color: 'red'
  },
  {
    id: 7,
    title: 'Implementar autenticação',
    content: 'Criar login com validação e proteção de rotas.',
    color: 'orange'
  },
  {
    id: 8,
    title: 'Adicionar dark mode',
    content: 'Alternar tema claro/escuro usando Tailwind.',
    color: 'gray'
  },
  {
    id: 9,
    title: 'Criar página de perfil',
    content: 'Exibir dados do usuário e permitir edição.',
    color: 'indigo'
  },
  {
    id: 10,
    title: 'Melhorar UX das notas',
    content: 'Adicionar animações e feedback visual nas ações.',
    color: 'teal'
  }
]
