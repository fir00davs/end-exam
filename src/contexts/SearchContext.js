import { createContext, useContext, useState } from "react"

const SearchContext = createContext()

export function SearchProvider({ children }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)

  const searchProducts = (term) => {
    setSearchTerm(term)
    setIsSearching(true)

    setTimeout(() => {
      if (term.trim() === "") {
        setSearchResults([])
        setIsSearching(false)
        return
      }

      const mockResults = [
        {
          id: "search1",
          name: `Беспроводные наушники "${term}"`,
          price: 79.99 * 13500,
          image: "https://avatars.mds.yandex.net/get-mpic/6212300/2a0000019651acae1cad5ae4bbad5857274f/optimize",
          category: "Электроника",
        },
        {
          id: "search2",
          name: `Смартфон с поддержкой "${term}"`,
          price: 299.99 * 13500,
          image: "https://avatars.mds.yandex.net/get-mpic/11846738/2a0000019675fd18f1a7f788674e07b781a4/optimize",
          category: "Электроника",
        },
        {
          id: "search3",
          name: `Футболка с принтом "${term}"`,
          price: 19.99 * 13500,
          image: "https://avatars.mds.yandex.net/get-mpic/4904293/2a00000195adb993b76bd1f8c0cdf62dc87a/optimize",
          category: "Одежда",
        },
      ]

      setSearchResults(mockResults)
      setIsSearching(false)
    }, 500)
  }

  const clearSearch = () => {
    setSearchTerm("")
    setSearchResults([])
  }

  return (
    <SearchContext.Provider
      value={{
        searchTerm,
        searchResults,
        isSearching,
        searchProducts,
        clearSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (context === undefined) {
    throw new Error("useSearch должен использоваться внутри SearchProvider")
  }
  return context
}
