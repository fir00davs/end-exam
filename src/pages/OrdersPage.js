import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { useAuth } from "../contexts/AuthContext"

function OrdersPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate("/login?redirect=/orders")
      return
    }

    const loadOrders = () => {
      setIsLoading(true)
      try {
        const savedOrders = localStorage.getItem(`uzumOrders_${user.id}`)
        if (savedOrders) {
          setOrders(JSON.parse(savedOrders))
        } else {
          const mockOrders = [
            {
              id: "ORD-" + Math.floor(Math.random() * 1000000),
              date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
              status: "Доставлен",
              total: 149.97 * 13500,
              items: [
                {
                  id: "1",
                  name: "Беспроводные наушники",
                  price: 79.99 * 13500,
                  quantity: 1,
                  image: "https://avatars.mds.yandex.net/get-mpic/6212300/2a0000019651acae1cad5ae4bbad5857274f/optimize",
                },
                {
                  id: "3",
                  name: "Рюкзак для ноутбука",
                  price: 49.99 * 13500,
                  quantity: 1,
                  image: "https://avatars.mds.yandex.net/get-mpic/7689172/2a0000019546fbf076de7913200f4c2e475f/optimize",
                },
              ],
              address: "ул. Примерная, д. 123, кв. 45, г. Ташкент",
              paymentMethod: "Карта",
            },
            {
              id: "ORD-" + Math.floor(Math.random() * 1000000),
              date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
              status: "Доставлен",
              total: 89.99 * 13500,
              items: [
                {
                  id: "4",
                  name: "Кофеварка",
                  price: 89.99 * 13500,
                  quantity: 1,
                  image: "https://avatars.mds.yandex.net/get-mpic/11318716/2a000001961a09d184db72a91ec3cff4fd24/optimize",
                },
              ],
              address: "ул. Примерная, д. 123, кв. 45, г. Ташкент",
              paymentMethod: "Наличные",
            },
          ]
          setOrders(mockOrders)
          localStorage.setItem(`uzumOrders_${user.id}`, JSON.stringify(mockOrders))
        }
      } catch (error) {
        console.error("Не удалось загрузить заказы:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadOrders()
  }, [user, navigate])

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString("ru-RU", options)
  }

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Мои заказы</h1>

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
        ) : orders.length === 0 ? (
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
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h2 className="text-2xl font-medium mb-2">У вас пока нет заказов</h2>
            <p className="text-gray-500 mb-6">Начните делать покупки, чтобы увидеть историю заказов.</p>
            <Link to="/" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md inline-block">
              Перейти к покупкам
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="border rounded-lg overflow-hidden bg-white">
                <div className="p-4 bg-gray-50 border-b flex flex-col sm:flex-row sm:items-center justify-between">
                  <div>
                    <div className="flex items-center">
                      <span className="font-medium">Заказ №{order.id}</span>
                      <span className="mx-2">•</span>
                      <span className="text-gray-600">{formatDate(order.date)}</span>
                    </div>
                    <div className="mt-1">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          order.status === "Доставлен"
                            ? "bg-green-100 text-green-800"
                            : order.status === "В пути"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <span className="text-gray-600">Сумма заказа:</span>
                    <span className="font-bold ml-2">{order.total.toLocaleString("ru-RU")} сум</span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center">
                        <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="ml-4 flex-grow">
                          <Link to={`/product/${item.id}`} className="font-medium hover:text-emerald-600">
                            {item.name}
                          </Link>
                          <div className="text-sm text-gray-600 mt-1">
                            {item.quantity} x {item.price.toLocaleString("ru-RU")} сум
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-medium">
                            {(item.price * item.quantity).toLocaleString("ru-RU")} сум
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Адрес доставки:</span>
                      <span>{order.address}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Способ оплаты:</span>
                      <span>{order.paymentMethod}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 border-t flex justify-between items-center">
                  <button className="text-emerald-600 hover:text-emerald-700 font-medium border-2 border-solid bg-green-200 hover:bg-green-300">Повторить заказ</button>
                  <Link
                    to={`/order/${order.id}`}
                    className="bg-emerald-600 hover:bg-emerald-700 text-black px-4 py-2 rounded-md border-2 border-solid"
                  >
                    Подробнее
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default OrdersPage