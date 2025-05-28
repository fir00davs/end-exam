import { Link, useNavigate } from "react-router-dom"
import { useCart } from "../contexts/CartContext"
import { useAuth } from "../contexts/AuthContext"
import { useWishlist } from "../contexts/WishlistContext"
import SearchBar from "./SearchBar"
import { useState, useEffect } from "react"

function Header() {
  const { itemCount } = useCart()
  const { wishlistCount } = useWishlist()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isProfileMenuOpen && !event.target.closest(".profile-menu")) {
        setIsProfileMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isProfileMenuOpen])

  return (
    <header className="border-b sticky top-0 bg-white z-10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-emerald-600">
          Uzum Магазин
        </Link>

        <div className="hidden md:flex items-center space-x-6 flex-1 max-w-xl mx-6">
          <SearchBar className="w-full" />
        </div>

        <div className="flex items-center space-x-4">

          {}
          {user ? (
            <div className="relative profile-menu">
              <button
                className="p-2 rounded-full hover:bg-gray-100 flex items-center"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="hidden md:inline text-sm">{user.name.split(" ")[0]}</span>
              </button>

              {}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
                  <div className="px-4 py-2 text-sm text-gray-700 border-b">{user.name}</div>
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsProfileMenuOpen(false)}>
                     Мой профиль
                  </Link>
                  <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsProfileMenuOpen(false)}>
                     Мои заказы
                  </Link>
                  <Link to="/wishlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsProfileMenuOpen(false)}>
                    Избранное
                  </Link>
                  <button
                    onClick={() => {
                      if (window.confirm("Вы уверены, что хотите выйти из аккаунта?")) {
                        logout(() => navigate("/"))
                        setIsProfileMenuOpen(false)
                      }
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 font-medium"
                  >
                     Выйти
                  </button>
                </div>
              )}
            </div>
          ) : (

            <Link to="/login" className="p-2 rounded-full hover:bg-gray-100 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="hidden md:inline text-sm">Войти</span>
            </Link>
          )}

          { }
          <Link to="/wishlist" className="p-2 rounded-full hover:bg-gray-100 relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center rounded-full bg-emerald-600 text-black text-xs">
                {wishlistCount}
              </span>
            )}
          </Link>

          { }
          <Link to="/cart" className="p-2 rounded-full hover:bg-gray-100 relative">
            {itemCount > 0 && (
              <span className="absolute -top-3 -right-3 h-5 w-5 flex items-center justify-center rounded-full bg-emerald-600 text-black text-xs shadow z-10">
                {itemCount}
              </span>
            )}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </Link>
        </div>
      </div>

      { }
      <div className="container mx-auto px-4 py-2 md:hidden">
        <SearchBar className="w-full" />
      </div>

      {}
      <nav className="container mx-auto px-4 py-2 overflow-x-auto">
        <ul className="flex space-x-6 whitespace-nowrap">
          <li><Link to="/category/electronics" className="text-sm font-medium hover:text-emerald-600">Электроника</Link></li>
          <li><Link to="/category/fashion" className="text-sm font-medium hover:text-emerald-600">Одежда</Link></li>
          <li><Link to="/category/home" className="text-sm font-medium hover:text-emerald-600">Дом и Сад</Link></li>
          <li><Link to="/category/beauty" className="text-sm font-medium hover:text-emerald-600">Красота</Link></li>
          <li><Link to="/category/sports" className="text-sm font-medium hover:text-emerald-600">Спорт</Link></li>
          <li><Link to="/category/toys" className="text-sm font-medium hover:text-emerald-600">Игрушки и Дети</Link></li>
          <li><Link to="/category/grocery" className="text-sm font-medium hover:text-emerald-600">Продукты</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
