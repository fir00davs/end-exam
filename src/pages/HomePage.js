import React from "react"
import { Link } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import ProductCard from "../components/ProductCard"
import samer from "../assets/samer.png"
import electronics from "../assets/electronics.png"
import colaction from "../assets/colection.png"
import electro from "../assets/electro.png"
import close from "../assets/close.png"
import home from "../assets/home.png"
import fase from "../assets/fase.png"
import gym from "../assets/gym.png"
import toy from "../assets/toy.png"
import product from "../assets/product.png"
import texnology from "../assets/texnology.png"

function HeroBanner() {
  const [currentSlide, setCurrentSlide] = React.useState(0)

  const slides = [
    {
      id: 1,
      title: "Летняя распродажа",
      description: "Скидки до 50% на выбранные товары",
      image: samer,
      color: "bg-blue-50",
    },
    {
      id: 2,
      title: "Новая электроника",
      description: "Откройте для себя новейшие технические гаджеты",
      image: electronics,
      color: "bg-emerald-50",
    },
    {
      id: 3,
      title: "Коллекция одежды",
      description: "Модные наряды на любой случай",
      image: colaction,
      color: "bg-amber-50",
    },
  ]

  const nextSlide = React.useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }, [slides.length])

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  React.useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [nextSlide])

  return (
    <section className="relative overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className={`min-w-full ${slide.color}`}>
            <div className="container mx-auto px-4 py-8 md:py-16 flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{slide.title}</h2>
                <p className="text-lg mb-6 text-gray-600">{slide.description}</p>
              </div>
              <div className="md:w-1/2">
                <img
                  src={slide.image || "/placeholder.svg"}
                  alt={slide.title}
                  className="rounded-lg shadow-md w-full"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        className="absolute left-2 top-1/2 transform -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center"
        onClick={prevSlide}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        className="absolute right-2 top-1/2 transform -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center"
        onClick={nextSlide}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`h-2 w-2 rounded-full ${currentSlide === index ? "bg-emerald-600" : "bg-gray-300"}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </section>
  )
}

function CategorySection() {
  const categories = [
    {
      id: 1,
      name: "Электроника",
      image: electro,
      link: "/category/electronics",
    },
    {
      id: 2,
      name: "Одежда",
      image: close,
      link: "/category/fashion",
    },
    {
      id: 3,
      name: "Дом и Сад",
      image: home,
      link: "/category/home",
    },
    {
      id: 4,
      name: "Красота",
      image: fase,
      link: "/category/beauty",
    },
    {
      id: 5,
      name: "Спорт",
      image: gym,
      link: "/category/sports",
    },
    {
      id: 6,
      name: "Игрушки и Дети",
      image: toy,
      link: "/category/toys",
    },
    {
      id: 7,
      name: "Продукты",
      image: product,
      link: "/category/grocery",
    },
    {
      id: 8,
      name: "Бытовая техника",
      image: texnology,
      link: "/category/appliances",
    },
  ]

  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Категории товаров</h2>
             <div className="grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 sm:gap-4">
            {categories.map((category) => (
              <Link key={category.id} to={category.link} className="flex flex-col items-center group">
                <div className="w-14 h-14 xs:w-16 xs:h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 aspect-square overflow-hidden mb-1 sm:mb-2 flex items-center justify-center">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-contain rounded-full border-2 border-gray-200 group-hover:border-emerald-600 transition-transform transform group-hover:scale-105"
                  />
                </div>
                <span className="text-[11px] xs:text-xs sm:text-base md:text-lg font-medium text-center group-hover:text-emerald-600">{category.name}</span>
              </Link>
            ))}
          </div>
    </section>
  )
}

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        { }
        <HeroBanner />

        { }
        <CategorySection />

        { }
        <section className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Популярные товары</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
            <ProductCard
              id="1"
              name="Беспроводные наушники"
              price={79.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/6212300/2a0000019651acae1cad5ae4bbad5857274f/optimize"
              rating={4.5}
              discount={15}
            />
            <ProductCard
              id="2"
              name="Умные часы"
              price={129.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/4944925/2a000001963405d246199c93cb3242427ec9/optimize"
              rating={4.2}
            />
            <ProductCard
              id="3"
              name="Рюкзак для ноутбука"
              price={49.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/7689172/2a0000019546fbf076de7913200f4c2e475f/optimize"
              rating={4.7}
              discount={20}
            />
            <ProductCard
              id="4"
              name="Кофеварка"
              price={89.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/11318716/2a000001961a09d184db72a91ec3cff4fd24/optimize"
              rating={4.3}
            />
            <ProductCard
              id="5"
              name="Фитнес-трекер"
              price={59.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/4977072/2a00000196330492d2a73d49a7ece24604f5/optimize"
              rating={4.1}
              discount={10}
            />
          </div>
        </section>

        { }
        <section className="bg-gray-50 py-8">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Горящие предложения</h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">Заканчивается через:</span>
                <span className="bg-emerald-600 text-black px-2 py-1 rounded text-sm font-medium">12:45:30</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
              <ProductCard
                id="6"
                name="Bluetooth колонка"
                price={39.99 * 13500}
                originalPrice={69.99 * 13500}
                image="https://avatars.mds.yandex.net/get-mpic/4696638/2a000001965c087974cfe2fa30818faa1154/optimize"
                rating={4.4}
                discount={40}
              />
              <ProductCard
                id="7"
                name="Электрическая зубная щетка"
                price={29.99 * 13500}
                originalPrice={49.99 * 13500}
                image="https://avatars.mds.yandex.net/get-mpic/15303770/2a00000197027f89f0f0da67dd9391af41f1/optimize"
                rating={4.6}
                discount={35}
              />
              <ProductCard
                id="8"
                name="Портативное зарядное устройство"
                price={19.99 * 13500}
                originalPrice={34.99 * 13500}
                image="https://images.uzum.uz/d052h6lpb7f46s8897l0/original.jpg"
                rating={4.3}
                discount={45}
              />
              <ProductCard
                id="9"
                name="Беспроводная мышь"
                price={14.99 * 13500}
                originalPrice={24.99 * 13500}
                image="https://avatars.mds.yandex.net/get-mpic/12369201/2a00000195eb966454cc735a69a53f7b4668/optimize"
                rating={4.2}
                discount={40}
              />
              <ProductCard
                id="10"
                name="Набор умных лампочек"
                price={24.99 * 13500}
                originalPrice={39.99 * 13500}
                image="https://avatars.mds.yandex.net/get-mpic/13695166/2a00000195fcab77994e01c74ad144ecc2fd/optimize"
                rating={4.5}
                discount={35}
              />
            </div>
          </div>
        </section>

        { }
        <section className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Новинки</h2>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
            <ProductCard
              id="11"
              name="Держатель для смартфона"
              price={12.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/14622206/2a0000019681f578b772a4fc4625cd5b2b8d/optimize"
              rating={4.0}
              isNew={true}
            />
            <ProductCard
              id="12"
              name="Беспроводные наушники-вкладыши"
              price={59.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/11047949/2a00000196853dbe69276e705f4c8ee13ff9/optimize"
              rating={4.8}
              isNew={true}
            />
            <ProductCard
              id="13"
              name="Цифровая камера"
              price={299.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/15462703/2a0000019671c1def7fc41561b734fa33dd6/optimize"
              rating={4.6}
              isNew={true}
            />
            <ProductCard
              id="14"
              name="Коврик для йоги"
              price={24.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/11520282/2a000001963421452c84ba4e31e93faa0f3e/optimize"
              rating={4.4}
              isNew={true}
            />
            <ProductCard
              id="15"
              name="Аэрогриль"
              price={89.99 * 13500}
              image="https://avatars.mds.yandex.net/get-mpic/1713519/2a00000196244556e6afa64dcdee9efd62f9/optimize"
              rating={4.7}
              isNew={true}
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default HomePage