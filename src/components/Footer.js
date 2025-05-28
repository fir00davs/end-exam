import { Link } from "react-router-dom"
import visa from "../assets/visa.png"
import mastercard from "../assets/master.png"
import paypal from "../assets/paypal.png"
import applepay from "../assets/pay.png"

function Footer() {
  return (
    <footer className="bg-gray-100 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Uzum Магазин</h3>
            <p className="text-sm text-gray-600 mb-4">
              Ваш универсальный магазин для всех потребностей с отличными предложениями и быстрой доставкой.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 rounded-full hover:bg-gray-200 ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-gray-200">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-gray-200">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Магазин</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/category/electronics" className="text-sm text-gray-600 hover:text-emerald-600">
                  Электроника
                </Link>
              </li>
              <li>
                <Link to="/category/fashion" className="text-sm text-gray-600 hover:text-emerald-600">
                  Одежда
                </Link>
              </li>
              <li>
                <Link to="/category/home" className="text-sm text-gray-600 hover:text-emerald-600">
                  Дом и Сад
                </Link>
              </li>
              <li>
                <Link to="/category/beauty" className="text-sm text-gray-600 hover:text-emerald-600">
                  Красота
                </Link>
              </li>
              <li>
                <Link to="/category/sports" className="text-sm text-gray-600 hover:text-emerald-600">
                  Спорт
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Обслуживание клиентов</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-600 hover:text-emerald-600">Связаться с нами</li>
              <li className="text-sm text-gray-600 hover:text-emerald-600">Часто задаваемые вопросы</li>
              <li className="text-sm text-gray-600 hover:text-emerald-600">Доставка</li>
              <li className="text-sm text-gray-600 hover:text-emerald-600">Возврат и возмещение</li>
              <li className="text-sm text-gray-600 hover:text-emerald-600">Условия и положения</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Рассылка</h3>
            <p className="text-sm text-gray-600 mb-4">
              Подпишитесь, чтобы получать обновления, доступ к эксклюзивным предложениям и многое другое.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Введите ваш email"
                className="rounded-l-md border-r-0 border py-2 px-4 flex-grow"
              />
              <button className="bg-emerald-600 hover:bg-emerald-700 text-black px-4 py-2 rounded-r-md border-2 border-solid">
                Подписаться
              </button>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-4" >
              <img src={visa} alt="Visa" className="h-9" />
              <img src={mastercard} alt="Mastercard" className="h-9" />
              <img src={paypal} alt="PayPal" className="h-9" />
              <img src={applepay} alt="Apple Pay" className="h-9" />
            </div>
          </div>

        </div>


      </div>
    </footer>
  )
}

export default Footer
