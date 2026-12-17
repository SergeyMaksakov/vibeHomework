import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  isLoading: boolean
  error: string
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({
  products,
  isLoading,
  error,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [searchValue, setSearchValue] = useState('')
  const [searchError, setSearchError] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')

  const handleSubmit = () => {
    const query = searchValue.trim()

    if (!query) {
      setSearchError('Введите название товара')
      setSubmittedQuery('')
      return
    }

    if (query.length === 1) {
      setSearchError('Введите минимум 2 символа')
      setSubmittedQuery('')
      return
    }

    setSearchError('')
    setSubmittedQuery(query)
  }

  const normalizedQuery = submittedQuery.toLowerCase()
  const filteredProducts = normalizedQuery
    ? products.filter((product) =>
        product.title.toLowerCase().includes(normalizedQuery),
      )
    : products

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
      <h1 className="mb-5 text-2xl font-bold text-slate-900">Каталог товаров</h1>
      <SearchForm
        value={searchValue}
        error={searchError}
        onChange={setSearchValue}
        onSubmit={handleSubmit}
      />
      <RequestState isLoading={isLoading} error={error} />
      {!isLoading && !error && (
        <>
          {normalizedQuery && filteredProducts.length === 0 ? (
            <p className="rounded-lg border border-slate-200 bg-white p-5 text-center text-slate-700">
              Ничего не найдено
            </p>
          ) : filteredProducts.length > 0 ? (
            <ProductList
              products={filteredProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />
          ) : null}
        </>
      )}
    </main>
  )
}
