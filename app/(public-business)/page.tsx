'use client'
import Image from "next/image";
import { motion, easeIn } from 'framer-motion'
import { CheckCircleIcon } from '@heroicons/react/24/outline'

export default function Home() {
  return (
    <>
    {/* HERO */}
      <section className="bg-white dark:bg-gray-900">
        <div className="grid max-w-screen-xl px-4 mx-auto lg:gap-8 xl:gap-0 lg:py-28 lg:grid-cols-12">
            <div className="mr-auto place-self-center lg:col-span-7">
                <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-5xl dark:text-white">Бизнес на счётчиках. Организуем «Под ключ»</h1>
                <p className="max-w-2xl pb-16 font-light text-gray-600 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">Быстро окупаемый от 2-х мес.</p>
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
      
      <div className="flex justify-between gap-4 w-[1280px] mx-auto mb-16 py-4 items-baseline flex-wrap ">
        <a href="#" className="w-1/4 grow bg-gradient-to-b from-gray-50 to-slate-100 border rounded-md:bg-slate-200 focus:ring-4 focus:outline-none focus:ring-gray-300 text-black rounded-lg inline-flex gap-2 items-center justify-center px-4 py-4 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 shadow-md">
          <CheckCircleIcon className="h-6 w-6" />
          <div className="font-sans text-sm font-semibold">Профессиональная переподготовка</div>
        </a>
        <a href="#" className="w-1/4 grow bg-gradient-to-b from-gray-50 to-slate-100 border rounded-md:bg-slate-200 focus:ring-4 focus:outline-none focus:ring-gray-300 text-black rounded-lg inline-flex gap-2 items-center justify-center px-4 py-4 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 shadow-md">
          <CheckCircleIcon className="h-6 w-6" />
          <div className="font-sans text-sm font-semibold">Оборудование рассрочка / аренда</div>
        </a>
        <a href="#" className="w-1/4 grow bg-gradient-to-b from-gray-50 to-slate-100 border rounded-md:bg-slate-200 focus:ring-4 focus:outline-none focus:ring-gray-300 text-black rounded-lg inline-flex gap-2 items-center justify-center px-4 py-4 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 shadow-md">
          <CheckCircleIcon className="h-6 w-6" />
          <div className="font-sans text-sm font-semibold">Аттестат аккредитации</div>
        </a>
        <a href="#" className="w-1/4 grow bg-gradient-to-b from-gray-50 to-slate-100 border rounded-md:bg-slate-200 focus:ring-4 focus:outline-none focus:ring-gray-300 text-black rounded-lg inline-flex gap-2 items-center justify-center px-4 py-4 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 shadow-md">
          <CheckCircleIcon className="h-6 w-6" />
          <div className="font-sans text-sm font-semibold">Франшиза по поверке счетчиков</div>
        </a>
        <a href="#" className="w-1/4 grow bg-gradient-to-b from-gray-50 to-slate-100 border rounded-md:bg-slate-200 focus:ring-4 focus:outline-none focus:ring-gray-300 text-black rounded-lg inline-flex gap-2 items-center justify-center px-4 py-4 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 shadow-md">
          <CheckCircleIcon className="h-6 w-6" />
          <div className="font-sans text-sm font-semibold">Аренда сайта</div>
        </a>
        <a href="#" className="w-1/4 grow bg-gradient-to-b from-gray-50 to-slate-100 border rounded-md:bg-slate-200 focus:ring-4 focus:outline-none focus:ring-gray-300 text-black rounded-lg inline-flex gap-2 items-center justify-center px-4 py-4 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 shadow-md">
          <CheckCircleIcon className="h-6 w-6" />
          <div className="font-sans text-sm font-semibold">Поставка счетчиков</div>
        </a>
      </div>
    </section>

    {/* FRANCHISE */}
    <section className="max-w-screen-xl m-auto rounded-xl bg-gray-100 pb-6">
      <div className="flex w-full bg-business-ad bg-cover p-12 rounded-xl">
        <div className="w-1/2 bg-white  h-full p-8 rounded-xl shadow-2xl">
          <h2 className="w-2/3 mb-8 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Франшиза поверка счетчиков воды</h2>
          {/* <p className="text-xl">Получите подробную консультацию по телефону</p> */}
          <ul className="list-disc ml-5 mb-20 leading-8">
            <li>Окупаемость 2-3 месяца</li>
            <li>Чистая прибыль с 1-го месяца работы</li>
            <li>Доход от 100 тыс.рублей в месяц</li>
          </ul>
          <div className="flex items-baseline justify-between">
            <a href="#" className="inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-white rounded-lg bg-sky-400 hover:bg-sky-500 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
              Заказать звонок
              <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </a>
            <a href="tel:+79066764160">+7 (906) 676-41-60</a>
            <a href="mailto:info@aquapoverka.ru">info@aquapoverka.ru</a>
          </div>
        </div>
      </div>
      <h2 className="p-8 text-center text-gray-600 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Что входит в франшизу</h2>
      <p className="px-8 pb-4 text-gray-500">Мы собрали полную базу знаний, по всем аспектам работы: организация бизнес процессов, общение с клиентами, поиск партнеров,запуск рекламных компаний и т.д. В базе хранятся все необходимые документы для работы, материалы для рекламы и прочее.</p>
      <div className="flex flex-wrap px-4">
        <div className="w-1/2 p-2">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">Аккредитация на осуществление деятельности</h3>
            <p className="text-gray-500">Полный комплект документов для осуществления легитимной деятельности по поверке счетчиков</p>
          </div>
        </div>
        <div className="w-1/2 p-2">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">Полное техническое сопровождение и поддержка на всех этапах</h3>
            <p className="text-gray-500">Мы на связи в любое время, все вопросы решаем вместе и оперативно. За вами будет закреплен менеджер с большим опытом работы</p>
          </div>
        </div>
        <div className="w-1/2 p-2">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">SEO сайт</h3>
            <p className="text-gray-500">Многостраничный сайт с мобильной версией. Сайтом занимается отдельный SEO - специалист, и комплексно продвигает по определенному городу, чтобы вы получали больше клиентов</p>
          </div>
        </div>
        <div className="w-1/2 p-2">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">Обучающие материалы</h3>
            <p className="text-gray-500">Обучение по развитию компании как в онлайн так и в оффлайн направлении. Так же работа с потенциальными партнерами, регламент проведения переговоров, скрипты и т.д.</p>
          </div>
        </div>
        <div className="w-1/2 p-2">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">Доступ к базе нормативных материалов</h3>
            <p className="text-gray-500">Доступ к обучающей базе знаний, вырезки из законов, положений и основам методик поверки</p>
          </div>
        </div>
        <div className="w-1/2 p-2">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">Юридическое сопровождение</h3>
            <p className="text-gray-500">Помощь во всех юридических аспектах: от регистрации ИП до составления всевозможных договоров и писем</p>
          </div>
        </div>
        <div className="w-1/2 p-2">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">Оптимизированный Landing page</h3>
            <p className="text-gray-500">Лендинг, оптимизирован и удобно разработан под все устрайства. Многие упускают это из вида, и теряют трафик с мобильных устройств</p>
          </div>
        </div>
        <div className="w-1/2 p-2">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">Фирменный стиль и все полиграфические материалы</h3>
            <p className="text-gray-500">Готовый брендбук от визиток до листовок. Все разработано и готово к печати.</p>
          </div>
        </div>
        
        
      </div>
    </section>

    {/* PRODUCTS */}
    <section className="max-w-screen-xl mx-auto my-10">
      <h2 className="text-3xl font-semibold">Оборудование</h2>
      <div className="flex justify-between gap-4 py-4 items-center">

        
        <div className="w-full pb-8 h-[420px] max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img className="p-5 rounded-t-lg" src="placeholder.webp" alt="product image" />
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
                    <span className="text-2xl font-bold text-dark-sea dark:text-white">150 000 руб.</span>
                    <a href="#" className="text-white bg-dark-sea hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
                </div>
            </div>
        </div>
        <div className="w-full pb-8 h-[420px] max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img className="p-5 rounded-t-lg" src="placeholder.webp" alt="product image" />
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
                  <span className="text-2xl font-bold text-dark-sea dark:text-white">195 000 руб.</span>
                  <a href="#" className="text-white bg-dark-sea hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
              </div>
            </div>
        </div>
        <div className="w-full pb-8 h-[420px] max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img className="p-5 rounded-t-lg" src="placeholder.webp" alt="product image" />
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
                    <span className="text-2xl font-bold text-dark-sea dark:text-white">270 000 руб.</span>
                    <a href="#" className="text-white bg-dark-sea hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
                </div>
            </div>
        </div>
        <div className="w-full pb-8 h-[420px] max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img className="p-5 rounded-t-lg" src="placeholder.webp" alt="product image" />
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
                    <span className="text-2xl font-bold text-dark-sea dark:text-white">55 000 руб.</span>
                    <a href="#" className="text-white bg-dark-sea hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
                </div>
            </div>
        </div>
      </div>  
    </section>

    {/* SUPPLY */}
    <section className="max-w-screen-xl mx-auto my-10">
      <h2 className="text-3xl font-semibold mb-4">Поставка счётчиков воды</h2>
      <ul className="list-disc ml-5">
        <li>Широкий ассортимент</li>
        <li>Оптовая цена</li>
        <li>Всегда в наличии</li>
        <li>Свежая поверка на 6 лет</li>
        <li>Гарантия замены</li>
        <li>С нами очень удобно</li>
      </ul>
    </section>

    {/* COURSE */}
    <section className="max-w-screen-xl mx-auto my-10">
      <h2 className="text-3xl font-semibold mb-4">Курс: Специалист по метрологии</h2>
      <p>Данный курс позволит Вам освоить специальность «Метрология и метрологическое обеспечение». И получить все знания и навыки, необходимые для успешной деятельности</p>
      <a href="#" className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
          Начать обучение
      </a>
    </section>
    
    {/* ACCREDITATION */}
    <section className="max-w-screen-xl mx-auto my-10">
      <h2 className="text-3xl font-semibold mb-4">Помощь в получение аккредитации для поверки счетчиков воды</h2>
      <p>Подтверждение компетентности / аудит</p>
      <p>Стоимость аккредитация на поверку счетчиков воды</p>
      <p>Помощь в получение аккредитации	от 140 000 рублей</p>
      <p>Полное сопровождение	от 250 000 рублей</p>
    </section>
    
    {/* STEPS */}
    <section>
    
        <div className="max-w-screen-xl m-auto py-20">
        <h2 className="text-3xl font-semibold mb-4">Схема работы с нами</h2>
          <div className="w-4/6 m-auto text-sm">
            <ul className="flex justify-center">
              <li className="w-1/4 p-2">
                <div className="rounded-full w-10 h-10 bg-sky-400 mb-4 flex justify-center">
                  <span className="w-9 h-9 my-auto px-3 py-2 block text-white rounded-full border-2 border-white font-bold">1</span>
                </div>
                <h3 className="font-bold mb-4">Подача заявки</h3>
                
              </li>
              <li className="w-1/4 p-2">
                <div className="rounded-full w-10 h-10 bg-sky-400 mb-4 flex justify-center">
                  <span className="w-9 h-9 my-auto px-3 py-2 block text-white rounded-full border-2 border-white font-bold">2</span>
                </div>
                <h3 className="font-bold mb-4">Консультация от эксперта</h3>
                
              </li>
              <li className="w-1/4 p-2">
                <div className="rounded-full w-10 h-10 bg-sky-400 mb-4 flex justify-center">
                  <span className="w-9 h-9 my-auto px-3 py-2 block text-white rounded-full border-2 border-white font-bold">3</span>
                </div>
                <h3 className="font-bold mb-4">Подготовка договора и документов</h3>
                
              </li>
              <li className="w-1/4 p-2">
                <div className="rounded-full w-10 h-10 bg-sky-400 mb-4 flex justify-center">
                  <span className="w-9 h-9 my-auto px-3 py-2 block text-white rounded-full border-2 border-white font-bold">4</span>
                </div>
                <h3 className="font-bold mb-4">Оплата услуг </h3>
                
              </li>
              <li className="w-1/4 p-2">
                <div className="rounded-full w-10 h-10 bg-sky-400 mb-4 flex justify-center">
                  <span className="w-9 h-9 my-auto px-3 py-2 block text-white rounded-full border-2 border-white font-bold">4</span>
                </div>
                <h3 className="font-bold mb-4">Получене документов </h3>
                
              </li>
            </ul>
          </div>
        </div>
      </section>
    

    {/* WEBSITE */}
    <section className="max-w-screen-xl mx-auto my-10">
      <h2 className="text-3xl font-semibold mb-4">Аренда сайта от 1500 руб.</h2>
      <p>Получай дополнительный поток заявок</p>
      <ol className="ml-5">
        <li>Быстрый запуск 1-2 дня</li>
        <li>Доверие клиентов</li>
        <li>Низкая цена</li>
        <li>Настройка и техническая поддержка</li>
      </ol>
      <h3>Преимущества аренды сайта</h3>
      <ol className="ml-5">
        <li>Звонки: Вы моментально получаете звонки и заявки</li>
        <li>Клиенты: Клиенты стабильный поток клиентов</li>
        <li>Экономия: Не нужно вкладываться в создание своего сайта</li>
        <li>Отсутствие сопутствующих затрат: Отсутствуют траты на тех поддерку и доработку</li>
        <li>Персонализация: Доработка под индивидуальные требования</li>
        <li>Поисковая оптимизация: Начинаем продвигать сайт с первого дня</li>
      </ol>
    </section>

     {/* WELCOME */}
     <section className="max-w-screen-xl mx-auto my-10">
      <h2 className="text-3xl font-semibold mb-4">Приглашаем к сотрудничеству</h2>
      <a href="tel:+79066764160">+7 (906) 676-41-60</a>
    </section>
    
    </>
  );
}