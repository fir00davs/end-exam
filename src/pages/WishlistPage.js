import { Link } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { useWishlist } from "../contexts/WishlistContext"
import { useCart } from "../contexts/CartContext"
import { useNotification } from "../contexts/NotificationContext"

function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlist()
  const { addItem } = useCart()
  const { addNotification } = useNotification()

  const handleAddToCart = (item) => {
    addItem(item)
    addNotification({
      type: "success",
      title: "Товар добавлен в корзину",
      message: item.name,
    })
  }

  const handleRemoveFromWishlist = (id, name) => {
    removeItem(id)
    addNotification({
      type: "info",
      title: "Товар удален из избранного",
      message: name,
    })
  }

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Избранное</h1>

        {items.length === 0 ? (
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
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <h2 className="text-2xl font-medium mb-2">У вас нет избранных товаров</h2>
            <p className="text-gray-500 mb-6">Добавьте товары в избранное, чтобы вернуться к ним позже.</p>
            <Link to="/" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md inline-block">
              Перейти к покупкам
            </Link>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">Всего товаров: {items.length}</p>
              <button
                className="text-red-500 hover:text-red-700 hover:bg-red-50 border border-red-200 px-4 py-2 rounded-md"
                onClick={() => {
                  clearWishlist()
                  addNotification({
                    type: "info",
                    title: "Список избранного очищен",
                  })
                }}
              >
                Очистить список
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item) => (
                <div key={item.id} className="border rounded-lg overflow-hidden bg-white">
                  <div className="relative">
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-48 object-cover"
                      />
                    </Link>
                    <button
                      className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center"
                      onClick={() => handleRemoveFromWishlist(item.id, item.name)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-red-500 fill-red-500"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </button>
                  </div>

                  <div className="p-4">
                    <Link to={`/product/${item.id}`} className="hover:text-emerald-600">
                      <h3 className="font-medium mb-2">{item.name}</h3>
                    </Link>
                    <p className="font-bold text-lg mb-4">{item.price.toLocaleString("ru-RU")} сум</p>
                    <button
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-black px-4 py-2 rounded-md flex items-center justify-center border-2 border-solid bg-green-200 hover:bg-green-300"
                      onClick={() => handleAddToCart(item)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      В корзину
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default WishlistPage
