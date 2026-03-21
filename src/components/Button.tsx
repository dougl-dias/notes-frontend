import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Color = 'primary' | 'info' | 'success' | 'warning' | 'danger' | 'transparent'
type Size = 'sm' | 'md' | 'lg'
type Shape = 'rounded' | 'circle'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  bgColor?: Color
  size?: Size
  shape?: Shape
  isSquare?: boolean
  icon?: ReactNode
  children?: ReactNode
}

const colorMap = {
  primary: 'bg-purple-700 text-white hover:bg-purple-800',
  info: 'bg-sky-500 text-white hover:bg-sky-600',
  success: 'bg-green-500 text-white hover:bg-green-600',
  warning: 'bg-yellow-500 text-white hover:bg-yellow-600',
  danger: 'bg-red-500 text-whit hover:bg-red-600',
  transparent: 'bg-transparent'
}

const sizes = {
  sm: 'px-4 py-1 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
}

const squareSizes = {
  sm: 'p-1 text-sm',
  md: 'p-2 text-base',
  lg: 'p-3 text-lg'
}

const shapes = {
  rounded: 'rounded-md',
  circle: 'rounded-full'
}

const Button = ({
  bgColor = 'primary',
  size = 'md',
  shape = 'rounded',
  icon,
  isSquare = false,
  className,
  children,
  ...props
}: ButtonProps) => {
  const base =
    'font-medium inline-flex items-center justify-center transition focus:outline-none focus:ring-2 ring-purple-700/50'

  return (
    <button
      className={[base, className, colorMap[bgColor], shapes[shape], isSquare ? squareSizes[size] : sizes[size]].join(
        ' '
      )}
      {...props}
    >
      {icon && icon}
      {children}
    </button>
  )
}

export default Button
