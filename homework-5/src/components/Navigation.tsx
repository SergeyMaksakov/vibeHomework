import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 font-medium ${
      isActive
        ? 'bg-blue-100 text-blue-800'
        : 'text-slate-700 hover:bg-slate-100'
    }`

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6">
        <NavLink to="/" className={linkClass}>
          Каталог
        </NavLink>
        <NavLink to="/favorites" className={linkClass}>
          Избранное ({favoriteCount})
        </NavLink>
      </nav>
    </header>
  )
}
