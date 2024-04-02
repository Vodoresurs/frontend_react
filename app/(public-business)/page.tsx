'use client'
import Image from "next/image";
import { motion, easeIn } from 'framer-motion'
import { CheckCircleIcon, EnvelopeIcon, UserIcon, ClipboardDocumentCheckIcon, ArrowLongRightIcon, BanknotesIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline'
import ProductList from "@/components/ProductList/ProductList";


export default function Home() {
  return (
    <>
    {/* HERO */}
      <section className="bg-white dark:bg-gray-900">
        <div className="grid max-w-screen-xl px-4 mx-auto lg:gap-8 xl:gap-0 lg:pt-28 lg:pb-16 lg:grid-cols-12">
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
    <section className="bg-white">
      <div className="flex flex-nowrap justify-between gap-4 w-[1280px] mx-auto mb-20 pb-8 items-baseline flex-wrap ">
        <div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600">
          <h3 className="text-lg font-black">ОБОРУДОВАНИЕ</h3>
          <p className="text-sm">рассрочка, аренда</p>
        </div>
        <div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600">
          <h3 className="text-lg font-black">ПЕРЕПОДГОТОВКА</h3>
          <p className="text-sm">с профессионалами</p>
        </div>
        <div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600">
          <h3 className="text-lg font-black">АККРЕДИТАЦИЯ</h3>
          <p className="text-sm">аттестат аккредитации</p>
        </div>
        <div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600">
          <h3 className="text-lg font-black">ВОДОСЧЕТЧИКИ</h3>
          <p className="text-sm">поставка счетчиков</p>
        </div>
        <div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600">
          <h3 className="text-lg font-black">ФРАНШИЗА</h3>
          <p className="text-sm">по поверке счетчиков</p>
        </div>
        <div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600">
          <h3 className="text-lg font-black">АРЕНДА САЙТА</h3>
          <p className="text-sm">по поверке счетчиков</p>
        </div>
      </div>
    </section>

    {/* FRANCHISE */}
    <motion.section
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.5,
        delay: 0.5,
        ease: [0, 0.71, 0.2, 1.01]
      }}
      className="max-w-screen-xl m-auto rounded-xl bg-gray-100 pb-6 my-20">
      <div
        
        className="flex w-full bg-business-ad bg-cover p-12 rounded-xl">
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
    </motion.section>

    {/* PRODUCTS */}
    <section className="max-w-screen-xl mx-auto my-20">
      <h2 className="p-8 text-center text-gray-600 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Оборудование</h2>
      <ProductList />  
    </section>

    {/* SUPPLY */}
    <section className="max-w-screen-xl m-auto rounded-xl bg-gray-100 ">
      <div className="w-full bg-meters-ad bg-cover bg-bottom p-12 rounded-xl h-[600px] flex flex-col items-center	justify-between">
        <div className="w-2/3 ">
        <h2 className="pb-8 text-center text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Поставка счётчиков воды</h2>
          <div className="flex flex-wrap justify-center">
            <div className="p-2">
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Широкий ассортимент</p>
              </div>
            </div>
            <div className="p-2">
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Оптовая цена</p>
              </div>
            </div>
            <div className="p-2">
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Всегда в наличии</p>
              </div>
            </div>
            <div className="p-2">
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Свежая поверка на 6 лет</p>
              </div>
            </div>
            <div className="p-2">
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Гарантия замены</p>
              </div>
            </div>
          </div>
        </div>
        
        <a href="#" className="w-40 inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-white rounded-lg bg-sky-400 hover:bg-sky-500 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
              Заказать
              <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </a>
      </div>
    </section>

    {/* COURSE */}
    <section className="max-w-screen-xl mx-auto my-10">
    <h2 className="p-8 text-center text-gray-600 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Курс: Специалист по метрологии</h2>
      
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
    <section className="max-w-screen-xl mx-auto my-20">
      <h2 className="mb-20 text-center text-gray-600 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Схема работы с нами</h2>
      <div>
        <div className="flex">
          <div className="w-1/5 text-center px-3">
            <div className="bg-gray-300 text-dark-sea rounded-lg flex items-center justify-center border border-gray-200">
              <div className="w-1/3 bg-transparent h-20 flex items-center justify-center icon-step">
                <EnvelopeIcon className="h-8 w-8"/>
              </div>
              <div className="w-2/3 bg-gray-200 h-24 flex flex-col items-center justify-center px-1 rounded-r-lg body-step">
                <h2 className="font-bold text-sm">Подача заявки</h2>
              </div>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <ArrowLongRightIcon className="h-8 w-8 text-gray-300"/>
          </div>
          <div className="w-1/5 text-center px-3">
            <div className="bg-gray-300 text-dark-sea rounded-lg flex items-center justify-center border border-gray-200">
              <div className="w-1/3 bg-transparent h-20 flex items-center justify-center icon-step">
                <UserIcon className="h-8 w-8"/>
              </div>
              <div className="w-2/3 bg-gray-200 h-24 flex flex-col items-center justify-center px-1 rounded-r-lg body-step">
                <h2 className="font-bold text-sm">Консультация от эксперта</h2>
              </div>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <ArrowLongRightIcon className="h-8 w-8 text-gray-300"/>
          </div>
          <div className="w-1/5 text-center px-3">
            <div className="bg-gray-300 text-dark-sea rounded-lg flex items-center justify-center border border-gray-200">
              <div className="w-1/3 bg-transparent h-20 flex items-center justify-center icon-step">
                <ClipboardDocumentIcon className="h-8 w-8"/>
              </div>
              <div className="w-2/3 bg-gray-200 h-24 flex flex-col items-center justify-center px-1 rounded-r-lg body-step">
                <h2 className="font-bold text-sm">Подготовка договора и документов</h2>
              </div>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <ArrowLongRightIcon className="h-8 w-8 text-gray-300"/>
          </div>
          <div className="w-1/5 text-center px-3">
            <div className="bg-gray-300 text-dark-sea rounded-lg flex items-center justify-center border border-gray-200">
              <div className="w-1/3 bg-transparent h-20 flex items-center justify-center icon-step">
                <BanknotesIcon className="h-8 w-8"/>
              </div>
              <div className="w-2/3 bg-gray-200 h-24 flex flex-col items-center justify-center px-1 rounded-r-lg body-step">
                <h2 className="font-bold text-sm">Оплата услуг</h2>
              </div>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <ArrowLongRightIcon className="h-8 w-8 text-gray-300"/>
          </div>
          <div className="w-1/5 text-center px-3">
            <div className="bg-gray-300 text-dark-sea rounded-lg flex items-center justify-center border border-gray-200">
              <div className="w-1/3 bg-transparent h-20 flex items-center justify-center icon-step">
                <ClipboardDocumentCheckIcon className="h-8 w-8"/>
              </div>
              <div className="w-2/3 bg-gray-200 h-24 flex flex-col items-center justify-center px-1 rounded-r-lg body-step">
                <h2 className="font-bold text-sm">Получене документов</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    

    {/* WEBSITE */}
    <section className="max-w-screen-xl mx-auto my-10">
      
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
    <section className="max-w-screen-xl m-auto rounded-xl bg-gray-100 ">
      <div className="w-full relative bg-gradient-to-r from-dark-sea to-blue-500 p-12 rounded-xl h-[400px] flex flex-col  justify-between text-white">
        <div className="w-2/3 ">
        <h2 className="pb-8 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Аренда сайта от 1500 руб.</h2>
          <div className="flex flex-wrap gap-3">
            <div>
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Быстрый запуск 1-2 дня</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Доверие клиентов</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Настройка и техническая поддержка</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Низкая цена</p>
              </div>
            </div>
          </div>
        </div>
        
        <a href="#" className="w-40 inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-gray-900 rounded-lg bg-white hover:bg-slate-200 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
              Заказать
              <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </a>
            <motion.img className="m-auto absolute bottom-0 right-10 -z-1"src="/website.png" alt="Счетчик воды" width="600" height="500"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.5,
                ease: [0, 0.71, 0.2, 1.01]
              }}
            />
      </div>
      
    </section>

     {/* WELCOME */}
     {/* <section className="max-w-screen-xl mx-auto my-10">
      <h2 className="text-3xl font-semibold mb-4">Приглашаем к сотрудничеству</h2>
      <a href="tel:+79066764160">+7 (906) 676-41-60</a>
    </section> */}
    
    </>
  );
}