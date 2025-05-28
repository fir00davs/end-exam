import { Link, useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { useCart } from "../contexts/CartContext"
import { useAuth } from "../contexts/AuthContext"

function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, subtotal } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const shipping = 4.99 * 13
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 ">Корзина</h1>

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
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <h2 className="text-2xl font-medium mb-2">Ваша корзина пуста</h2>
            <p className="text-gray-500 mb-6">Похоже, вы еще ничего не добавили в корзину.</p>
            <Link to="/" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md inline-block">
              Продолжить покупки
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-6">
                    Товары в корзине ({items.reduce((total, item) => total + item.quantity, 0)})
                  </h2>

                  <div className="space-y-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center">
                        <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0 mb-4 sm:mb-0">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="sm:ml-4 flex-grow">
                          <Link to={`/product/${item.id}`} className="font-medium hover:text-emerald-600">
                            {item.name}
                          </Link>
                          <div className="text-gray-500 text-sm mt-1">
                            Цена за единицу: {item.price.toLocaleString("ru-RU")} сум
                          </div>
                        </div>

                        <div className="flex items-center mt-4 sm:mt-0">
                          <div className="flex items-center border rounded-md mr-4">
                            <button
                              className="h-8 w-8 flex items-center justify-center"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-3 w-3"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                              </svg>
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button
                              className="h-8 w-8 flex items-center justify-center"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-3 w-3"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                />
                              </svg>
                            </button>
                          </div>

                          <div className="text-right min-w-[80px]">
                            <div className="font-medium">
                              {(item.price * item.quantity).toLocaleString("ru-RU")} сум
                            </div>
                            <button
                              className="h-8 px-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                              onClick={() => removeItem(item.id)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t p-6 flex items-center justify-between">
                  <Link
                    to="/"
                    className="flex items-center border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50"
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
                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                      />
                    </svg>
                    Продолжить покупки
                  </Link>

                  <button
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 border border-red-200 px-4 py-2 rounded-md"
                    onClick={clearCart}
                  >
                    Очистить корзину
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-4">
                <h2 className="text-xl font-bold mb-6">Сводка заказа</h2>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Подытог</span>
                    <span className="font-medium">{subtotal.toLocaleString("ru-RU")} сум</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Доставка</span>
                    <span className="font-medium">{shipping.toLocaleString("ru-RU")} сум</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Налог</span>
                    <span className="font-medium">{tax.toLocaleString("ru-RU")} сум</span>
                  </div>

                  <hr className="border-t border-gray-200" />

                  <div className="flex justify-between">
                    <span className="font-bold">Итого</span>
                    <span className="font-bold">{total.toLocaleString("ru-RU")} сум</span>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center">
                    <input
                      type="text"
                      placeholder="Промокод"
                      className="border border-r-0 rounded-l-md px-4 py-2 flex-grow"
                    />
                    <button className="bg-gray-100 border border-l-0 rounded-r-md px-4 py-2">Применить</button>
                  </div>

                  <button
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-black px-4 py-2 rounded-md border-2 border-solid bg-green-200 hover:bg-green-300"
                    onClick={() => {
                      if (items.length > 0) {
                        navigate(user ? "/checkout" : "/login?redirect=/checkout")
                      }
                    }}
                    disabled={items.length === 0}
                  >
                    Перейти к оформлению
                  </button>
                </div>

                <div className="mt-6">
                  <h3 className="font-medium mb-2">Мы принимаем</h3>
                  <div className="flex items-center space-x-2">
                    <img src="/placeholder.svg?height=30&width=40" alt="Visa" className="h-6" />
                    <img src="/placeholder.svg?height=30&width=40" alt="Mastercard" className="h-6" />
                    <img src="/placeholder.svg?height=30&width=40" alt="PayPal" className="h-6" />
                    <img src="/placeholder.svg?height=30&width=40" alt="Apple Pay" className="h-6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default CartPage