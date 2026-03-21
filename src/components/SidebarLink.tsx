import { NavLink, type NavLinkProps } from 'react-router'

const SidebarLink = ({ className, children, ...props }: NavLinkProps) => {
  const base =
    'text-slate-100/50 group flex justify-between rounded transition hover:text-slate-100 hover:bg-white/5 py-2 px-3'

  return (
    <NavLink
      className={({ isActive }) => [base, className, isActive && 'text-slate-100'].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </NavLink>
  )
}

export default SidebarLink
