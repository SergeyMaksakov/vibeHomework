interface RequestStateProps {
  isLoading: boolean
  error: string
}

export default function RequestState({ isLoading, error }: RequestStateProps) {
  if (isLoading) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white p-5 text-center text-slate-700">
        Загрузка товаров…
      </p>
    )
  }

  if (error) {
    return (
      <p className="rounded-lg border border-red-200 bg-red-50 p-5 text-center font-medium text-red-700">
        {error}
      </p>
    )
  }

  return null
}
