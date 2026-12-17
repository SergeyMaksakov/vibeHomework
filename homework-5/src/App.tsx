import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import type { Product } from './types'

interface DummyJsonResponse {
  products: Product[]
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30')
        if (!response.ok) {
          throw new Error('HTTP error')
        }

        const data = (await response.json()) as DummyJsonResponse
        setProducts(data.products)
      } catch {
        setError('Не удалось загрузить товары')
      } finally {
        setIsLoading(false)
      }
    }

    void loadProducts()
  }, [])

  const toggleFavorite = (id: number) => {
    setFavoriteIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((favoriteId) => favoriteId !== id)
        : [...currentIds, id],
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation favoriteCount={favoriteIds.length} />
      <Routes>
        <Route
          path="/"
          element={
            <CatalogPage
              products={products}
              isLoading={isLoading}
              error={error}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <FavoritesPage
              products={products}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/products/:id"
          element={
            <ProductPage
              products={products}
              isLoading={isLoading}
              error={error}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}
