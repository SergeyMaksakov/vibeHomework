import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  isLoading: boolean
  error: string
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({
  products,
  isLoading,
  error,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams<{ id: string }>()
  const numericId = Number(id)
  const product = products.find((item) => item.id === numericId)

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
      <RequestState isLoading={isLoading} error={error} />
      {!isLoading && !error && (
        <>
          {product ? (
            <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
              <h1 className="break-words text-2xl font-bold text-slate-900">
                {product.title}
              </h1>
              <p className="mt-3 break-words text-slate-600">{product.category}</p>
              <p className="mt-5 text-lg font-semibold text-slate-900">{product.price}</p>
              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                className={`mt-5 rounded-lg border px-4 py-2.5 font-medium ${
                  favoriteIds.includes(product.id)
                    ? 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
                    : 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                {favoriteIds.includes(product.id)
                  ? 'Удалить из избранного'
                  : 'Добавить в избранное'}
              </button>
            </article>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-5 text-center sm:p-8">
              <h1 className="text-2xl font-bold text-slate-900">Товар не найден</h1>
              <Link
                to="/"
                className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700"
              >
                В каталог
              </Link>
            </div>
          )}
        </>
      )}
    </main>
  )
}
