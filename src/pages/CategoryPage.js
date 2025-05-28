import { useParams, Link } from "react-router-dom"
import { useState, useEffect } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import ProductCard from "../components/ProductCard"

function CategoryPage() {
  const { slug } = useParams()
  const [products, setProducts] = useState([])
  const [categoryName, setCategoryName] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true)

      await new Promise((resolve) => setTimeout(resolve, 500))

      let mockProducts = []

      if (slug === "electronics") {
        mockProducts = [
          {
            id: "1",
            name: "Беспроводные наушники Sony WH-1000XM4",
            price: 79.99 * 13500,
            image: "https://avatars.mds.yandex.net/get-mpic/5297001/2a00000195c6e0595e18e9ab8518c50c6e8f/optimize",
            rating: 4.8,
            discount: 15,
            description:
              "Премиальные беспроводные наушники с шумоподавлением, обеспечивающие исключительное качество звука и комфорт при длительном использовании.",
            specifications: {
              Тип: "Накладные, беспроводные",
              "Время работы": "До 30 часов",
              Bluetooth: "5.0",
              Шумоподавление: "Активное",
              Вес: "254 г",
              Цвет: "Черный",
            },
            features: [
              "Технология шумоподавления HD QN1",
              "Поддержка LDAC для передачи звука высокого разрешения",
              "Сенсорное управление",
              "Функция быстрой зарядки",
              "Мультиточечное подключение",
            ],
            stock: 15,
            brand: "Sony",
            category: "Аудио",
          },
          {
            id: "2",
            name: "Смартфон Samsung Galaxy S21",
            price: 129.99 * 13500,
            image: "https://avatars.mds.yandex.net/get-mpic/14365984/2a00000197022fd60bef7ad3da5bb334e91a/optimize",
            rating: 4.6,
            description:
              "Флагманский смартфон с мощным процессором, великолепной камерой и ярким дисплеем для требовательных пользователей.",
            specifications: {
              Экран: "6.2 дюйма, Dynamic AMOLED 2X",
              Процессор: "Exynos 2100",
              "Оперативная память": "8 ГБ",
              "Встроенная память": "128 ГБ",
              "Основная камера": "64 МП + 12 МП + 12 МП",
              "Фронтальная камера": "10 МП",
              Аккумулятор: "4000 мАч",
              "Операционная система": "Android 11",
            },
            features: [
              "8K видеосъемка",
              "Защита от воды и пыли IP68",
              "Поддержка 5G",
              "Беспроводная зарядка",
              "Ультразвуковой сканер отпечатков пальцев",
            ],
            stock: 8,
            brand: "Samsung",
            category: "Смартфоны",
          },
          {
            id: "3",
            name: "Ноутбук Apple MacBook Pro 14",
            price: 399.99 * 13500,
            image: "https://avatars.mds.yandex.net/get-mpic/15282130/2a000001966d38b76140d74f55201a24c93f/optimize",
            rating: 4.9,
            discount: 10,
            description:
              "Профессиональный ноутбук с революционным чипом M1 Pro, потрясающим дисплеем Liquid Retina XDR и длительным временем автономной работы.",
            specifications: {
              Процессор: "Apple M1 Pro",
              "Оперативная память": "16 ГБ",
              Накопитель: "512 ГБ SSD",
              Дисплей: "14 дюймов, Liquid Retina XDR",
              Разрешение: "3024 x 1964",
              Графика: "16-ядерный графический процессор",
              Порты: "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3",
              "Операционная система": "macOS Monterey",
            },
            features: [
              "Процессор M1 Pro с 10 ядрами",
              "До 17 часов автономной работы",
              "Камера FaceTime HD 1080p",
              "Система из шести динамиков",
              "Клавиатура Magic Keyboard с подсветкой",
            ],
            stock: 5,
            brand: "Apple",
            category: "Ноутбуки",
          },
          {
            id: "4",
            name: "Умные часы Apple Watch Series 7",
            price: 89.99 * 13500,
            image: "https://avatars.mds.yandex.net/get-mpic/12529549/2a000001963923b77635b06844e7c784f47b/optimize",
            rating: 4.7,
            description:
              "Инновационные умные часы с большим всегда включенным дисплеем, продвинутыми функциями здоровья и фитнеса, и быстрой зарядкой.",
            specifications: {
              "Размер корпуса": "45 мм",
              Дисплей: "Always-On Retina LTPO OLED",
              Процессор: "Apple S7",
              Память: "32 ГБ",
              Водонепроницаемость: "До 50 метров",
              Датчики: "Пульсометр, ЭКГ, датчик кислорода в крови",
              Батарея: "До 18 часов",
            },
            features: [
              "Измерение уровня кислорода в крови",
              "Электрокардиограмма (ЭКГ)",
              "Обнаружение падений",
              "Отслеживание сна",
              "Быстрая зарядка (80% за 45 минут)",
            ],
            stock: 12,
            brand: "Apple",
            category: "Умные часы",
          },
          {
            id: "5",
            name: "Планшет Samsung Galaxy Tab S7+",
            price: 159.99 * 13500,
            image: "https://avatars.mds.yandex.net/get-mpic/5232557/2a00000195b70969782c5af11d075a6b5bf6/optimize",
            rating: 4.5,
            discount: 20,
            description:
              "Премиальный планшет с великолепным AMOLED-дисплеем, мощным процессором и стилусом S Pen для работы и творчества.",
            specifications: {
              Экран: "12.4 дюйма, Super AMOLED",
              Разрешение: "2800 x 1752",
              Процессор: "Snapdragon 865+",
              "Оперативная память": "6 ГБ",
              "Встроенная память": "128 ГБ",
              "Основная камера": "13 МП + 5 МП",
              "Фронтальная камера": "8 МП",
              Аккумулятор: "10090 мАч",
            },
            features: [
              "Стилус S Pen в комплекте",
              "Частота обновления 120 Гц",
              "Четыре динамика AKG",
              "Поддержка Samsung DeX",
              "Сканер отпечатков пальцев в экране",
            ],
            stock: 7,
            brand: "Samsung",
            category: "Планшеты",
          },
        ]
      } else if (slug === "fashion") {
        mockProducts = [
          {
            id: "101",
            name: "Мужская куртка Columbia Watertight II",
            price: 49.99 * 13500,
            image: "https://avatars.mds.yandex.net/get-mpic/7978910/2a00000195c6b52b037809e013e4b5ee1734/optimize",
            rating: 4.5,
            discount: 15,
            description:
              "Легкая водонепроницаемая куртка для защиты от дождя и ветра, идеальная для активного отдыха и повседневного использования.",
            specifications: {
              Материал: "100% нейлон",
              Подкладка: "Полиэстер",
              Водонепроницаемость: "Omni-Tech технология",
              Капюшон: "Регулируемый, убирается в воротник",
              Карманы: "2 боковых на молнии",
              Размеры: "S, M, L, XL, XXL",
              Цвет: "Черный",
            },
            features: [
              "Полностью проклеенные швы",
              "Регулируемые манжеты на липучках",
              "Регулируемый низ куртки",
              "Легко складывается в карман",
              "Светоотражающие элементы",
            ],
            stock: 20,
            brand: "Columbia",
            category: "Верхняя одежда",
          },
        ]
      } else if (slug === "home") {
        mockProducts = [
          {
            id: "201",
            name: "Умная колонка Amazon Echo Dot (4-го поколения)",
            price: 39.99 * 13500,
            image: "https://avatars.mds.yandex.net/get-mpic/14354979/2a0000019666b399f77491d8a16cddba8d69/optimize",
            rating: 4.7,
            description:
              "Компактная умная колонка с голосовым помощником Alexa для управления умным домом, прослушивания музыки и получения информации.",
            specifications: {
              Размеры: "100 x 100 x 89 мм",
              Вес: "328 г",
              "Wi-Fi": "802.11a/b/g/n/ac (2.4 и 5 ГГц)",
              Bluetooth: "A2DP и AVRCP",
              Динамик: "1.6-дюймовый",
              Цвет: "Серый",
            },
            features: [
              "Голосовой помощник Alexa",
              "Управление умным домом",
              "Потоковое воспроизведение музыки",
              "Звонки и сообщения",
              "Датчик температуры",
            ],
            stock: 25,
            brand: "Amazon",
            category: "Умный дом",
          },
        ]
      } else {
        mockProducts = [
          {
            id: "301",
            name: "Пример товара для категории " + slug,
            price: 59.99 * 13500,
            image: "https://kzmprp0glcj3if77yxqp.lite.vusercontent.net/placeholder.svg?height=500&width=1200",
            rating: 4.3,
            description: "Описание примера товара для данной категории.",
            specifications: {
              "Характеристика 1": "Значение 1",
              "Характеристика 2": "Значение 2",
              "Характеристика 3": "Значение 3",
            },
            features: ["Особенность 1", "Особенность 2", "Особенность 3"],
            stock: 10,
            brand: "Бренд",
            category: "Подкатегория",
          },
        ]
      }

      setProducts(mockProducts)
      setCategoryName(getCategoryDisplayName(slug))
      setIsLoading(false)
    }

    fetchProducts()
  }, [slug])

  const getCategoryDisplayName = (slug) => {
    const categoryMap = {
      electronics: "Электроника",
      fashion: "Одежда",
      home: "Дом и Сад",
      beauty: "Красота",
      sports: "Спорт",
      toys: "Игрушки и Дети",
      grocery: "Продукты",
    }

    return categoryMap[slug] || slug.charAt(0).toUpperCase() + slug.slice(1)
  }

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-6">
          <Link to="/" className="text-gray-500 hover:text-emerald-600">
            Главная
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">{categoryName}</span>
        </div>

        <h1 className="text-3xl font-bold mb-8">{categoryName}</h1>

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
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Товары не найдены</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                rating={product.rating}
                discount={product.discount}
                description={product.description}
                specifications={product.specifications}
                features={product.features}
                stock={product.stock}
                brand={product.brand}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default CategoryPage
