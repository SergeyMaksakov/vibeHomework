interface SearchFormProps {
  value: string
  error: string
  onChange: (value: string) => void
  onSubmit: () => void
}

export default function SearchForm({
  value,
  error,
  onChange,
  onSubmit,
}: SearchFormProps) {
  return (
    <form
      className="mb-6 flex flex-col gap-2 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <div className="min-w-0 flex-1">
        <label className="sr-only" htmlFor="product-search">
          Название товара
        </label>
        <input
          id="product-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          placeholder="Название товара"
        />
        {error && (
          <p className="mt-2 text-sm font-medium text-red-600" role="alert">
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
      >
        Найти
      </button>
    </form>
  )
}
