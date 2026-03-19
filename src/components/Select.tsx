import type { ReactNode, SelectHTMLAttributes } from 'react'

import { Field } from '@headlessui/react'
import { FaChevronDown } from 'react-icons/fa6'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children: ReactNode
}

function Select({ children, className, ...props }: SelectProps) {
  const base =
    'block w-full appearance-none rounded-lg border-none bg-white/5 px-3 py-1.5 text-sm/6 text-slate-200 *:text-slate-900'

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
