import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <Link
          to={`/products/${product.id}`}
          className="block break-words text-lg font-semibold text-slate-900 hover:text-blue-700"
        >
          {product.title}
        </Link>
        <p className="mt-2 break-words text-sm text-slate-600">{product.category}</p>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="font-semibold text-slate-900">{product.price}</p>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className={`rounded-lg border px-3 py-2 text-sm font-medium ${
            isFavorite
              ? 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
              : 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
          }`}
          aria-label={
            isFavorite
              ? `Удалить ${product.title} из избранного`
              : `Добавить ${product.title} в избранное`
          }
        >
          {isFavorite ? 'Удалить из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  )
}
