'use client'
import { motion } from 'framer-motion'
import { CheckCircleIcon } from '@heroicons/react/24/outline'
import Button from '../Button/Button';
import { useRouter } from 'next/navigation'


const features = [
    "Быстрый запуск 1-2 дня",
    "Доверие клиентов",
    "Настройка и техническая поддержка",
    "Низкая цена",
];

const background = "bg-gradient-to-r from-dark-sea to-blue-500";

const buttons = [
    {
        text: "Заказать",
        link: "/poverka",
        type: "primary",
    },
    {
      text: "Заказать",
      link: "/poverka",
      type: "primary",
  },
]

const Banner = () => {

    const router = useRouter();

    return (
        <section id="website" className="max-w-screen-xl m-auto rounded-xl px-4">
      <div className={`w-full relative p-12 rounded-xl flex flex-col justify-between text-white ${background}`}>
        <div className="md:w-1/2     mb-10 z-10">
        <h2 className="pb-8 text-2xl md:text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Аренда сайта от 1500 руб.</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            {features.map((feature, i) => 
                <div key={i}>
                    <div className="rounded-xl p-2 md:p-4 shadow-sm inline-flex items-center gap-2 bg-slate-50 bg-opacity-10 hover:bg-opacity-20">
                        <CheckCircleIcon className="h-6 w-6"/>
                        <p>{feature}</p>
                    </div>
                </div>
            )}
            
          </div>
        </div>
        <div className='flex gap-2 flex-wrap z-10'>
          {buttons.map((button, i) => 
              // <a key={i} href={button.link} className="w-40 z-10 inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-gray-900 rounded-lg bg-white hover:bg-slate-200 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
              //     {button.text}
              //     <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
              // </a>
              <Button key={i} text={button.text} type={button.type} action={() => router.push(button.link)}/>
          )}
        </div>
        
        <motion.img className="m-auto absolute bottom-0 right-10 z-0 w-1/2"src="/website.png" alt="Счетчик воды" width="600" height="500"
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
    )
} 

export default Banner;