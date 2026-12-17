import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 text-center sm:px-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Маршрут не найден</h1>
        <Link
          to="/"
          className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          В каталог
        </Link>
      </div>
    </main>
  )
}
