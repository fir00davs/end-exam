import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { useSearch } from "../contexts/SearchContext"

function SearchBar({ className = "" }) {
  const { searchTerm, searchResults, isSearching, searchProducts, clearSearch } = useSearch()
  const [inputValue, setInputValue] = useState(searchTerm)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const searchRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputValue.trim()) {
        searchProducts(inputValue)
      } else {
        clearSearch()
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [inputValue, searchProducts, clearSearch])

  useEffect(() => {
    setIsDropdownOpen(searchResults.length > 0 || isSearching)
  }, [searchResults, isSearching])

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  const handleResultClick = (productId) => {
    navigate(`/product/${productId}`)
    setIsDropdownOpen(false)
    clearSearch()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(inputValue)}`)
      setIsDropdownOpen(false)
    }
  }

  return (
    <div className={`relative ${className}`} ref={searchRef}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <input
            type="search"
            placeholder="Поиск товаров..."
            value={inputValue}
            onChange={handleInputChange}
            className="w-full pl-10 pr-4 py-2 border rounded-md"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {inputValue && (
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 border-2 border-solid"
              onClick={() => {
                setInputValue("")
                clearSearch()
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </div>
      </form>

      {isDropdownOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-96 overflow-y-auto">
          {isSearching ? (
            <div className="p-4 text-center text-gray-500">
              <svg
                className="animate-spin h-5 w-5 mx-auto mb-2"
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
              Поиск...
            </div>
          ) : searchResults.length > 0 ? (
            <>
              {searchResults.map((product) => (
                <div
                  key={product.id}
                  className="p-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleResultClick(product.id)}
                >
                  <div className="flex items-center">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-10 h-10 object-cover rounded mr-3"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{product.name}</p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-gray-500">{product.category}</span>
                        <span className="text-xs font-medium">{product.price.toLocaleString("ru-RU")} сум</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="p-2 border-t">
                <button
                  className="w-full text-center text-sm text-emerald-600 hover:underline border-2 border-solid"
                  onClick={() => {
                    navigate(`/search?q=${encodeURIComponent(inputValue)}`)
                    setIsDropdownOpen(false)
                  }}
                >
                  Показать все результаты
                </button>
              </div>
            </>
          ) : (
            <div className="p-4 text-center text-gray-500">Ничего не найдено</div>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchBar