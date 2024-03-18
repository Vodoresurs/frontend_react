'use client'
import Image from "next/image";
import { motion, easeIn } from 'framer-motion'

export default function Home() {
  return (
    <>
    {/* HERO */}
      <section className="bg-white dark:bg-gray-900">
        <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
            <div className="mr-auto place-self-center lg:col-span-7">
                <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-5xl dark:text-white">Бизнес на счётчиках. Организуем «Под ключ»</h1>
                <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">Быстро окупаемый от 2-х мес.</p>
                <a href="#" className="inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-white rounded-lg bg-sky-400 hover:bg-sky-500 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
                    Заказать звонок
                    <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                </a>
                <a href="#" className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                    Узнать подробнее
                </a> 
            </div>
            <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
            <motion.img className="m-auto"src="/water-meter_a.png" alt="Счетчик воды" width="500" height="500"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.4,
                ease: [0, 0.71, 0.2, 1.01]
              }}
            />
            </div>                
        </div>
    </section>

    {/* FEATURES */}
    <section>
      <div className="flex justify-between gap-4 w-[1280px] m-auto py-4 items-center">
        <a href="#" className="w-full sm:w-auto bg-gray-800 hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-300 text-white rounded-lg inline-flex items-center justify-center px-4 py-2.5 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700">
          {/* <svg className="me-3 w-7 h-7" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="apple" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path></svg> */}
          <div className="text-left rtl:text-right">
              
              <div className="-mt-1 font-sans text-sm font-semibold">Профессиональная переподготовка</div>
          </div>
          {/* Оборудование рассрочка / аренда
            Аттестат аккредитации
            Франшиза по поверке счетчиков
            Мобильное придложение
            Аренда сайта
            Поставка счетчиков */}
        </a>
      </div>
    </section>

    {/* PRODUCTS */}
    <section>
      <div className="flex justify-between gap-4 w-[1280px] m-auto py-4 items-center">

        
        <div className="w-full h-[420px] max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img className="p-8 rounded-t-lg" src="placeholder.webp" alt="product image" />
            </a>
            
            <div className="flex h-1/2 flex-col justify-between gap-4 px-5 pb-5">
              <div className="flex flex-col	gap-4">
                <a href="#">
                    <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">УПСЖ 5П</h5>
                </a>
                <p className="text-xs text-gray-900 dark:text-white">Легкое управление
                  Прочный корпус
                  Длинная непрерывная работа 36ч. Проливки и фиксации данных
                  Надёжная
                  Беспроводной пульт проводной пульт 6 метров</p>
              </div>
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">150 000 руб.</span>
                    <a href="#" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
                </div>
            </div>
        </div>
        <div className="w-full h-[420px] max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img className="p-8 rounded-t-lg" src="placeholder.webp" alt="product image" />
            </a>
            <div className="flex h-1/2 flex-col justify-between gap-4 px-5 pb-5">
              <div className="flex flex-col gap-4">
                <a href="#">
                    <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">ВПУ-Энерго М</h5>
                </a>
                <p className="text-xs text-gray-900 dark:text-white">Беспроводной пульт
                  Небольшой вес
                  Дополнительные опции: A и B</p>
              </div>
              <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">195 000 руб.</span>
                  <a href="#" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
              </div>
            </div>
        </div>
        <div className="w-full h-[420px] max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img className="p-8 rounded-t-lg" src="placeholder.webp" alt="product image" />
            </a>
            <div className="flex h-1/2 flex-col justify-between gap-4 px-5 pb-5">
              <div className="flex flex-col	gap-4">
                <a href="#">
                    <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">УППА-3А</h5>
                </a>
                <p className="text-xs text-gray-900 dark:text-white">Автоматизированная
                  Нет необходимости приобретать дополнительное оборудование
                  Легкая
                  Передача данных напрямую в Аршин</p>
              </div>
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">270 000 руб.</span>
                    <a href="#" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
                </div>
            </div>
        </div>
        <div className="w-full h-[420px] max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img className="p-8 rounded-t-lg" src="placeholder.webp" alt="product image" />
            </a>
            
            <div className="flex h-1/2 flex-col justify-between gap-4 px-5 pb-5">
              <div className="flex flex-col	gap-4">
                <a href="#">
                    <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">Комплект метролога</h5>
                </a>
                <p className="text-xs text-gray-900 dark:text-white">Секундомер механический СОПпр-2а-3-000
                  Термометр контактный цифровой с выносным датчиком ИТ-17 С-01
                  Термогигрометр автономный ИВА-6Н-Д</p>
              </div>
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">55 000 руб.</span>
                    <a href="#" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
                </div>
            </div>
        </div>

      </div>  
    </section>
    </>
  );
}