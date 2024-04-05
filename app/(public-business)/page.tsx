'use client'
import Image from "next/image";
import { motion, easeIn } from 'framer-motion'
import { CheckCircleIcon, EnvelopeIcon, UserIcon, ClipboardDocumentCheckIcon, ArrowLongRightIcon, BanknotesIcon, ClipboardDocumentIcon, VideoCameraIcon, PhoneIcon } from '@heroicons/react/24/outline'
import ProductList from "@/components/ProductList/ProductList";
import Hero from "@/components/Blocks/Hero";
import Franchise from "@/components/Blocks/Franchise";
import Accreditation from "@/components/Blocks/Accreditation";
import Steps from "@/components/Blocks/Steps";
import Products from "@/components/Blocks/Products";


export default function Home() {
  return (
    <>
    {/* HERO */}
    <Hero />
    
    {/* FRANCHISE */}
    <Franchise />

      

      {/* ACCREDITATION */}
    <Accreditation />

    {/* STEPS */}
    <Steps />

    {/* PRODUCTS */}
    <Products />

  

    {/* SUPPLY */}
    <section id="website" className="max-w-screen-xl px-4 m-auto rounded-xl">
      <div className="w-full relative flex flex-col justify-between bg-gradient-to-r from-sky-200/60 to-sky-200 p-6 md:p-12 rounded-xl h-[400px] overflow-hidden">
        <div className="md:w-2/3">
          <h2 className="pb-8 text-2xl md:text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Поставка счётчиков воды</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <div>
              <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Широкий ассортимент</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Оптовая цена</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Всегда в наличии</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Свежая поверка на 6 лет</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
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
                delay: 0.1,
                ease: [0, 0.71, 0.2, 1.01]
              }}
            />
      </div>
      
    </section>
    
    {/* COURSE */}
    <section id="course" className="max-w-screen-xl px-4 mx-auto my-10 ">
      <div className="w-full relative bg-gradient-to-r from-sky-200/60 to-sky-200 p-12 rounded-xl flex flex-col justify-between gap-8">
        <div className="md:w-2/3">
          <h2 className="pb-8 text-2xl md:text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Курс: Специалист по метрологии</h2>
          <p className="md:w-2/3">Данный курс позволит Вам освоить специальность <strong>«Метрология и метрологическое обеспечение»</strong>. И получить все знания и навыки, необходимые для успешной деятельности</p>
          
        </div>
        <div className="flex gap-3 flex-wrap">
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
          
          <motion.img className="m-auto absolute bottom-0 right-20 -z-1 hidden md:block"src="/worker.png" alt="метролог" width="350" height="400"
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
    <section id="website" className="max-w-screen-xl m-auto rounded-xl px-4  ">
      <div className="w-full relative bg-gradient-to-r from-dark-sea to-blue-500 p-12 rounded-xl h-[400px] flex flex-col  justify-between text-white">
        <div className="md:w-2/3">
        <h2 className="pb-8 text-2xl md:text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Аренда сайта от 1500 руб.</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <div>
              <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Быстрый запуск 1-2 дня</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Доверие клиентов</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                <CheckCircleIcon className="h-6 w-6"/>
                <p>Настройка и техническая поддержка</p>
              </div>
            </div>
            <div>
              <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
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
            <motion.img className="m-auto absolute bottom-0 right-10 -z-1 w-1/2"src="/website.png" alt="Счетчик воды" width="600" height="500"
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

     {/* WELCOME */}
     {/* <section className="max-w-screen-xl mx-auto my-10">
      <h2 className="text-3xl font-semibold mb-4">Приглашаем к сотрудничеству</h2>
      <a href="tel:+79066764160">+7 (906) 676-41-60</a>
    </section> */}
    
    </>
  );
}