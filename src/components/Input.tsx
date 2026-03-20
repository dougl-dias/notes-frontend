import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

function Input({ type = 'text', className, ...props }: InputProps) {
  const base =
    'text-sm w-full px-3 py-2 bg-white/5 rounded-md transition placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-700'

  return (
    <div>
      <input type={type} className={[base, className].join(' ')} {...props} />
    </div>
  )
}

export default Input
