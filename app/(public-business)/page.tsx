'use client'
import Image from "next/image";
import { motion, easeIn } from 'framer-motion'
import { CheckCircleIcon, EnvelopeIcon, UserIcon, ClipboardDocumentCheckIcon, ArrowLongRightIcon, BanknotesIcon, ClipboardDocumentIcon, VideoCameraIcon, PhoneIcon } from '@heroicons/react/24/outline'
import ProductList from "@/components/ProductList/ProductList";


export default function Home() {
  return (
    <>
    {/* HERO */}
      <section className="bg-white dark:bg-gray-900">
        <div className="grid max-w-screen-xl px-4 mx-auto lg:gap-8 xl:gap-0 lg:py-20 lg:grid-cols-12">
            <div className="mr-auto place-self-center lg:col-span-7">
            
                <motion.h1
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1,
                    ease: [0, 0.71, 0.2, 1.01]
                  }}
                  className="max-w-2xl mb-8 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-5xl dark:text-white">Бизнес на счётчиках. Организуем «Под ключ»</motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.2,
                    ease: [0, 0.71, 0.2, 1.01]
                  }}
                  className="max-w-2xl pb-16 font-light text-gray-600 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">Быстро окупаемый от 2-х месяцев</motion.p>
                <motion.div className=""
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.4,
                    ease: [0, 0.71, 0.2, 1.01]
                  }}
                >
                  <a href="#" className="inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-white rounded-lg bg-sky-400 hover:bg-sky-500 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
                      Позвонить
                      <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                  </a>
                  <a href="#" className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                    +7 (950) 745-3445
                  </a>
                </motion.div>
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
      <motion.div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600"
          initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 1.1,
              ease: [0, 0.71, 0.2, 1.01]
            }}
        >
          <a href="#franchise">
            <h3 className="text-lg font-black">ФРАНШИЗА</h3>
          </a>
          <p className="text-sm">по поверке счетчиков</p>
        </motion.div>
        <motion.div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600"
          initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 1.2,
              ease: [0, 0.71, 0.2, 1.01]
            }}
        >
          
          <a href="#accreditation">
            <h3 className="text-lg font-black">АККРЕДИТАЦИЯ</h3>
          </a>
          <p className="text-sm">помощь в получении</p>
        </motion.div>
        
        <motion.div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600"
          initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 1.3,
              ease: [0, 0.71, 0.2, 1.01]
            }}
        >
          <a href="#firm">
            <h3 className="text-lg font-black">ПОКУПКА ФИРМЫ</h3>
          </a>
          <p className="text-sm">по поверке счетчиков</p>
        </motion.div>
        <motion.div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600"
          initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 1.4,
              ease: [0, 0.71, 0.2, 1.01]
            }}
        >
          <a href="#products">
            <h3 className="text-lg font-black">ОБОРУДОВАНИЕ</h3>
          </a>
          <p className="text-sm">рассрочка, аренда</p>
        </motion.div>
        <motion.div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600"
          initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 1.5,
              ease: [0, 0.71, 0.2, 1.01]
            }}
        >
          <a href="#supply">
            <h3 className="text-lg font-black">ВОДОСЧЕТЧИКИ</h3>
          </a>
          <p className="text-sm">поставка счетчиков</p>
        </motion.div>
        
        <motion.div className="px-6 py-4 bg-sky-100 bg-opacity-70	rounded-md text-center text-sky-600"
          initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 1.6,
              ease: [0, 0.71, 0.2, 1.01]
            }}
        >
          <a href="#website">
            <h3 className="text-lg font-black">АРЕНДА САЙТА</h3>
          </a>
          <p className="text-sm">для онлайн заявок</p>
        </motion.div>
        
      </div>
    </section>

    {/* FRANCHISE */}
    

      <motion.section
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.5,
          delay: 0.1,
          ease: [0, 0.71, 0.2, 1.01]
        }}
        id="franchise"
        className="w-full m-auto bg-gray-100 mt-20">
        <div className="bg-dark-sea/80 py-14 text-white">
          <div className="max-w-screen-xl mx-auto ">
          <h2 className="pb-8 text-3xl font-extrabold  tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Франшиза поверка счетчиков воды</h2>
            <div className="flex flex w-full gap-8">
              
              <div className="w-1/2">
                {/* <p className="text-xl">Получите подробную консультацию по телефону</p> */}
                
                <div className="flex flex-col gap-3 mb-10">

                  

                  <div>
                    <div>
                      <div className="rounded-xl p-2 inline-flex items-center gap-2 hover:bg-opacity-20">
                        <CheckCircleIcon className="h-12 w-12 rounded-xl p-2 bg-white/10" />
                        <p>Окупаемость 2-3 месяца</p>
                      </div>
                    </div>
                    <div>
                      <div className="rounded-xl p-2 inline-flex items-center gap-2 hover:bg-opacity-20">
                      <CheckCircleIcon className="h-12 w-12 rounded-xl p-2 bg-white/10" />
                        <p>Чистая прибыль с 1-го месяца работы</p>
                      </div>
                    </div>
                    <div>
                      <div className="rounded-xl p-2 inline-flex items-center gap-2 hover:bg-opacity-20">
                      <CheckCircleIcon className="h-12 w-12 rounded-xl p-2 bg-white/10" />
                        <p>Доход от 100 тыс.рублей в месяц</p>
                      </div>
                    </div>
                  </div>

                  
                </div>
                <div className="flex items-baseline text-xl font-extrabold gap-8">
                    <div className="flex items-center">
                      <PhoneIcon className="h-6 w-6"/>
                      <a className="px-2" href="tel:+79066764160">+7 (906) 676-41-60</a>
                    </div>
                    <div className="flex items-center">
                      <EnvelopeIcon className="h-6 w-6"/>
                      <a className="px-2" href="mailto:info@aquapoverka.ru">info@aquapoverka.ru</a>
                    </div>
                  </div>
              </div>
              
              <div className="w-1/2">
                <Image className="w-full float-bottom rounded-xl object-cover" src="/business-ad.png" alt="франшиза" width="500" height="500"></Image>
              </div>
            </div>
            
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto py-10">
          <h2 className="py-8 text-dark-sea text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Что входит в франшизу</h2>
          <p className="pb-4 text-gray-500">Мы собрали полную базу знаний, по всем аспектам работы: организация бизнес процессов, общение с клиентами, поиск партнеров,запуск рекламных компаний и т.д. В базе хранятся все необходимые документы для работы, материалы для рекламы и прочее.</p>
          <div className="flex flex-wrap">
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
        </div>
      </motion.section>

      {/* ACCREDITATION */}
    {/* <section className="max-w-screen-xl mx-auto my-10"> */}
      {/* <h2 className="text-3xl font-semibold mb-4">Помощь в получение аккредитации для поверки счетчиков воды</h2> */}
      <section id="accreditation" className="bg-white dark:bg-gray-900">
          <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
            <div className="mx-auto max-w-screen-md text-center mb-8 lg:mb-12">
              <h2 className="py-8 text-dark-sea text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Помощь в получение аккредитации для поверки счетчиков воды</h2>
              <p className="mb-5 font-light text-gray-500 sm:text-xl dark:text-gray-400">Подтверждение компетентности / аудит</p>
            </div>
            <div className="space-y-8 lg:grid lg:grid-cols-2 sm:gap-6 xl:gap-10 lg:space-y-0">
              
              <div className="flex flex-col p-6 mx-auto max-w-lg text-center text-gray-900 bg-white rounded-xl border border-gray-100 shadow dark:border-gray-600 xl:p-10 dark:bg-gray-800 dark:text-white">
                <h3 className="mb-8 text-2xl font-semibold">Помощь в получение аккредитации</h3>
                {/* <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">Помощь в получение аккредитации.</p> */}
                {/* <div className="flex justify-center items-baseline my-8">
                  <span className="mr-2 text-5xl font-extrabold">от 140 000 </span>
                  <span className="text-gray-500 dark:text-gray-400">руб.</span>
                </div> */}
                
                <ul role="list" className="mb-8 space-y-4 text-left">
                  <li className="flex items-center space-x-3">
                    
                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    <span>Помощь в подборе оборудования</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    
                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    <span>Подготовка всех документов под ключ</span>
                  </li>
                  
                  
                  <li className="flex items-center space-x-3">
                    
                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    <span>Консультация по оформлению</span>
                  </li>
                </ul>
                <a href="#" className="w-40 inline-flex items-center justify-center  px-5 py-3 mx-auto mt-auto text-base font-medium text-center text-white rounded-lg bg-sky-400 hover:bg-sky-500 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
              Узнать цену
              <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </a>
              </div>
              
              <div className="flex flex-col p-6 mx-auto max-w-lg text-center text-gray-900 bg-white rounded-xl border border-gray-100 shadow dark:border-gray-600 xl:p-10 dark:bg-gray-800 dark:text-white">
                <h3 className="mb-8 text-2xl font-semibold">Полное сопровождение</h3>
                {/* <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">Полное сопровождение. Полное сопровождение.</p> */}
                {/* <div className="flex justify-center items-baseline my-8">
                  <span className="mr-2 text-5xl font-extrabold">от 250 000 </span>
                  <span className="text-gray-500 dark:text-gray-400">руб.</span>
                </div> */}
                
                <ul role="list" className="mb-8 space-y-4 text-left">
                  <li className="flex items-center space-x-3">
                   
                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    <span>Помощь в подборе оборудования</span>
                  </li>
                  <li className="flex items-center space-x-3">
                  
                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    <span>Обучение сотрудников</span>
                  </li>
                  <li className="flex items-center space-x-3">
                   
                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    <span>Подготовка всех документов под ключ</span>
                  </li>
                  <li className="flex items-center space-x-3">
              
                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    <span>В вашем распоряжение наш штат опытных и высококвалифицированных сотрудников</span>
                  </li>
                  
                </ul>
                <a href="#" className="w-40 inline-flex items-center justify-center px-5 py-3 mx-auto mt-auto text-base font-medium text-center text-white rounded-lg bg-sky-400 hover:bg-sky-500 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
              Узнать цену
              <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </a>
              </div>
   
              {/* <div className="flex flex-col p-6 mx-auto max-w-lg text-gray-900 bg-white rounded-lg border border-gray-100 shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
                <h3 className="mb-4 text-2xl font-semibold">Enterprise</h3>
                <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">Аккредитация пройдет успешно, если использовать консультационные услуги от специализированной компании, которая работает с аккредитацией каждый день. Заручившись поддержкой профессионалов, фирма, занимающаяся счетчиками по учету воды, быстро и беспроблемно получит аттестат, и сможет приступить к работе. Поверка аппаратуры, особенно если речь идет про счетчик, требует много знаний от специалистов. Поэтому перед выдачей аттестата, ФСА тщательно проверяет поверителей.</p>
                
                
                <a href="#" className="text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:ring-primary-200 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:text-white  dark:focus:ring-primary-900">Get started</a>
              </div> */}
            </div>
          </div>
        </section>
      
      <p></p>
      <p></p>
    {/* </section> */}

    {/* STEPS */}
    <section className="w-full  bg-dark-sea/80 mt-20 py-12">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex">
          <h2 className="mb-6 text-center text-white text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Схема работы с нами</h2>
          <p className="w-3/5 mx-auto text-white mb-10">Для успешного прохождения аккредитации наша компания рекомендует воспользоваться консультационными услугами специализированной фирмы, которая занимается аккредитацией ежедневно. При поддержке опытных профессионалов ваше предприятие, специализирующееся на установке счетчиков для учета воды, быстро и без проблем получит соответствующий аттестат и сможет приступить к своей деятельности.</p>
        </div>
      
      
      <div>
        <div className="flex py-10">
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
                <h2 className="font-bold text-sm">Получение документов</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>

    {/* PRODUCTS */}
    <section id="products" className="w-full bg-gray-100 mb-20 py-16">
      <div className="max-w-screen-xl mx-auto">
      <h2 className="p-8 text-center text-gray-600 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Оборудование</h2>
      
      <ProductList />  
      </div>
    </section>

  

    {/* SUPPLY */}
    <section id="website" className="max-w-screen-xl m-auto rounded-xl bg-gray-100">
      <div className="w-full relative flex flex-col justify-between bg-gradient-to-r from-sky-200/60 to-sky-200 p-12 rounded-xl h-[400px] overflow-hidden">
        <div className="w-2/3 ">
          <h2 className="pb-8 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Поставка счётчиков воды</h2>
          <div className="flex flex-wrap gap-3">
            <div>
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Широкий ассортимент</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Оптовая цена</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Всегда в наличии</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Свежая поверка на 6 лет</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Гарантия замены</p>
              </div>
            </div>
          </div>
        </div>
          <div className="z-10">
            <a href="callto: +79511192228" className="w-40 inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-gray-900 rounded-lg bg-white hover:bg-slate-200 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900 ">
              Заказать
              <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </a>
            <a href="callto: +79511192228" className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
              +7 (951) 119-2228
            </a>
          </div>
            <motion.img className="m-auto absolute bottom-0 right-0 "src="/www.png" alt="Счетчик воды" width="1280" height="500"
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
    
    {/* COURSE */}
    <section id="course" className="max-w-screen-xl mx-auto my-20 ">
      <div className="w-full relative bg-gradient-to-r from-sky-200/60 to-sky-200 p-12 rounded-xl flex flex-col justify-between gap-8">
        <div className="w-2/3 ">
          <h2 className="pb-8 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Курс: Специалист по метрологии</h2>
          <p className="w-2/3">Данный курс позволит Вам освоить специальность <strong>«Метрология и метрологическое обеспечение»</strong>. И получить все знания и навыки, необходимые для успешной деятельности</p>
          
        </div>
        <div className="flex gap-3">
            <div>
              <div className="rounded-xl p-2 inline-flex items-center gap-2 bg-white bg-opacity-0 hover:bg-opacity-20">
                <ClipboardDocumentCheckIcon className="h-8 w-8"/>
                <p>диплом о профессиональной переподготовке</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-2 inline-flex items-center gap-2 bg-white bg-opacity-0 hover:bg-opacity-20">
                <VideoCameraIcon className="h-8 w-8"/>
                <p>возможность дистанционной защиты</p>
              </div>
            </div>
          </div>
        
          <a href="#" className="w-60 inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-white rounded-lg bg-sky-400 hover:bg-sky-500 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
              Начать обучение
              <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
          </a>
          
          <motion.img className="m-auto absolute bottom-0 right-20 -z-1"src="/worker.png" alt="метролог" width="350" height="400"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.1,
              ease: [0, 0.71, 0.2, 1.01]
            }}
          />
      </div>
    </section>
    

    {/* WEBSITE */}
    {/* <section className="max-w-screen-xl mx-auto my-10">
      
      <h3>Преимущества аренды сайта</h3>
      <ol className="ml-5">
        <li>Звонки: Вы моментально получаете звонки и заявки</li>
        <li>Клиенты: Клиенты стабильный поток клиентов</li>
        <li>Экономия: Не нужно вкладываться в создание своего сайта</li>
        <li>Отсутствие сопутствующих затрат: Отсутствуют траты на тех поддерку и доработку</li>
        <li>Персонализация: Доработка под индивидуальные требования</li>
        <li>Поисковая оптимизация: Начинаем продвигать сайт с первого дня</li>
      </ol>
    </section> */}
    <section id="website" className="max-w-screen-xl m-auto rounded-xl bg-gray-100">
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