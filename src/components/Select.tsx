import type { ReactNode, SelectHTMLAttributes } from 'react'

import { Field } from '@headlessui/react'
import { FaChevronDown } from 'react-icons/fa6'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children: ReactNode
}

const Select = ({ children, className, ...props }: SelectProps) => {
  const base =
    'text-sm/6 text-slate-100 block w-full appearance-none px-3 py-1.5 bg-white/5 rounded-md transition focus:outline-none focus:ring-2 focus:ring-purple-700 *:text-slate-900'

  return (
    <Field>
      <div className='relative'>
        <select className={[base, className].join(' ')} {...props}>
          {children}
        </select>

        <FaChevronDown
          className='group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-white/60'
          aria-hidden='true'
        />
      </div>
    </Field>
  )
}

export default Select
