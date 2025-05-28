import { useEffect, useState } from "react"
import { useLocation, Link } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import ProductCard from "../components/ProductCard"

function SearchResultsPage() {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const query = searchParams.get("q") || ""

  const [isLoading, setIsLoading] = useState(true)
  const [results, setResults] = useState([])
  const [filters, setFilters] = useState({
    category: "all",
    priceRange: [0, 1000000],
    sort: "relevance",
  })

  useEffect(() => {
    setIsLoading(true)

    setTimeout(() => {
      const mockResults = [
        {
          id: "search1",
          name: `Беспроводные наушники "${query}"`,
          price: 79.99 * 13500,
          image: "https://avatars.mds.yandex.net/get-mpic/6212300/2a0000019651acae1cad5ae4bbad5857274f/optimize",
          rating: 4.5,
          category: "Электроника",
          discount: 15,
        },
        {
          id: "search2",
          name: `Смартфон с поддержкой "${query}"`,
          price: 299.99 * 13500,
          image: "https://avatars.mds.yandex.net/get-mpic/16488918/2a00000196b9880813709c8b90fa5cff9cb2/optimize",
          rating: 4.8,
          category: "Электроника",
        },
        {
          id: "search3",
          name: `Футболка с принтом "${query}"`,
          price: 19.99 * 13500,
          image: "https://avatars.mds.yandex.net/get-mpic/4904293/2a00000195adb993b76bd1f8c0cdf62dc87a/optimize",
          rating: 4.2,
          category: "Одежда",
          discount: 10,
        },
        {
          id: "search4",
          name: `Кроссовки "${query}" спортивные`,
          price: 89.99 * 13500,
          image: "https://avatars.mds.yandex.net/get-mpic/12140066/2a00000195ec7cc6f71ce50e8a874efce4ae/optimize",
          rating: 4.6,
          category: "Обувь",
        },
        {
          id: "search5",
          name: `Книга "${query}" - бестселлер`,
          price: 14.99 * 13500,
          image: "https://avatars.mds.yandex.net/get-mpic/12280826/2a00000195c6e38895be41a5c81c1c2a5c62/optimize",
          rating: 4.7,
          category: "Книги",
          isNew: true,
        },
        {
          id: "search6",
          name: `Набор посуды "${query}"`,
          price: 49.99 * 13500,
          image: "https://avatars.mds.yandex.net/get-mpic/16417422/2a00000196ed2c6db41752f9ff6fea660473/optimize",
          rating: 4.3,
          category: "Дом и Сад",
          discount: 20,
        },
      ]

      setResults(mockResults)
      setIsLoading(false)
    }, 1000)
  }, [query])

  const filteredResults = results
    .filter((item) => filters.category === "all" || item.category === filters.category)
    .filter((item) => item.price >= filters.priceRange[0] && item.price <= filters.priceRange[1])
    .sort((a, b) => {
      switch (filters.sort) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        default:
          return 0
      }
    })

  const categories = ["all", ...new Set(results.map((item) => item.category))]

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-6">
          <Link to="/" className="text-gray-500 hover:text-emerald-600">
            Главная
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">Поиск</span>
        </div>

        <h1 className="text-3xl font-bold mb-2">Результаты поиска</h1>
        <p className="text-gray-600 mb-8">
          {isLoading ? "Поиск..." : `Найдено ${filteredResults.length} товаров по запросу "${query}"`}
        </p>

        <div className="flex flex-col lg:flex-row gap-8">
          {}
          <div className="lg:w-64 shrink-0">
            <div className="border rounded-lg p-4 sticky top-4 bg-white">
              <h2 className="font-bold text-lg mb-4">Фильтры</h2>

              <div className="space-y-6">
                {}
                <div>
                  <h3 className="font-medium mb-3">Категории</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center">
                        <input
                          type="radio"
                          id={`category-${category}`}
                          name="category"
                          checked={filters.category === category}
                          onChange={() => setFilters({ ...filters, category })}
                          className="mr-2"
                        />
                        <label htmlFor={`category-${category}`} className="text-sm">
                          {category === "all" ? "Все категории" : category}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {}
                <div>
                  <h3 className="font-medium mb-3">Сортировка</h3>
                  <select
                    className="w-full border rounded-md p-2"
                    value={filters.sort}
                    onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                  >
                    <option value="relevance">По релевантности</option>
                    <option value="price-asc">Цена: по возрастанию</option>
                    <option value="price-desc">Цена: по убыванию</option>
                    <option value="rating">По рейтингу</option>
                  </select>
                </div>

                {}
                <div>
                  <h3 className="font-medium mb-3">Ценовой диапазон</h3>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      className="w-full border rounded-md p-2"
                      placeholder="От"
                      value={filters.priceRange[0]}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          priceRange: [Number.parseInt(e.target.value) || 0, filters.priceRange[1]],
                        })
                      }
                    />
                    <span>-</span>
                    <input
                      type="number"
                      className="w-full border rounded-md p-2"
                      placeholder="До"
                      value={filters.priceRange[1]}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          priceRange: [filters.priceRange[0], Number.parseInt(e.target.value) || 1000000],
                        })
                      }
                    />
                  </div>
                </div>

                <button
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md"
                  onClick={() =>
                    setFilters({
                      category: "all",
                      priceRange: [0, 1000000],
                      sort: "relevance",
                    })
                  }
                >
                  Сбросить фильтры
                </button>
              </div>
            </div>
          </div>

          {}
          <div className="flex-1">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <svg
                  className="animate-spin h-10 w-10 text-emerald-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="text-center py-12">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-16 w-16 mx-auto mb-4 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h2 className="text-2xl font-medium mb-2">Ничего не найдено</h2>
                <p className="text-gray-500 mb-6">Попробуйте изменить параметры поиска или сбросить фильтры.</p>
                <button
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md inline-block"
                  onClick={() =>
                    setFilters({
                      category: "all",
                      priceRange: [0, 1000000],
                      sort: "relevance",
                    })
                  }
                >
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredResults.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.image}
                    rating={product.rating}
                    discount={product.discount}
                    isNew={product.isNew}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default SearchResultsPage
