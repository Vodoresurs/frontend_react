import { motion } from 'framer-motion'
import { Children, ReactNode } from 'react';

interface IButton {
    text: string;
    link: string;
    type: "primary" | "secondary";
    icon?: string
}

interface IHero {
    title: string;
    description: string;
    image: string;
    buttons: IButton[]
}

interface IFeature {
    title: string;
    description: string;
    link: string
}

const hero: IHero = {
    title: "Бизнес на счётчиках. Организуем «Под ключ»",
    description: "Быстро окупаемый от 2-х месяцев",
    image: "/water-meter_a.png",
    buttons: [
        {
            text: "Позвонить",
            link: "callto: +79507453445",
            type: "primary",
            icon: "arrow"
        },
        {
            text: "+7 (950) 745-34-45",
            link: "callto: +79507453445",
            type: "secondary",
        }
    ]
};

const features: IFeature[] = [
    {
        title: "ФРАНШИЗА",
        description: "по поверке счетчиков",
        link: "#franchise"
    },
    {
        title: "АККРЕДИТАЦИЯ",
        description: "помощь в получении",
        link: "#accreditation"
    },
    {
        title: "ПОКУПКА ФИРМЫ",
        description: "по поверке счетчиков",
        link: "#firm"
    },
    {
        title: "ОБОРУДОВАНИЕ",
        description: "рассрочка, аренда",
        link: "#products"
    },
    {
        title: "ВОДОСЧЕТЧИКИ",
        description: "поставка счетчиков",
        link: "#supply"
    },
    {
        title: "АРЕНДА САЙТА",
        description: "для онлайн заявок",
        link: "#website"
    },
];

const buttonStyles: { [key: string]: string; } = {
    primary: "text-white bg-sky-400 hover:bg-sky-500 focus:ring-primary-300 dark:focus:ring-primary-900",
    secondary: "text-gray-900 border border-gray-300 hover:bg-gray-100 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
}

const Hero = () => {
    return (
        <>
            <section className="bg-white dark:bg-gray-900">
                <div className="grid px-4 max-w-screen-xl py-10 mx-auto lg:gap-8 xl:gap-0 lg:py-20 lg:grid-cols-12">
                    <div className="mr-auto place-self-center lg:col-span-7 order-2 md:order-1">

                        <motion.h1
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 1,
                                ease: [0, 0.71, 0.2, 1.01]
                            }}
                            className="max-w-2xl mb-8 text-2xl md:text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-5xl dark:text-white">{hero.title}</motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 1,
                                delay: 0.2,
                                ease: [0, 0.71, 0.2, 1.01]
                            }}
                            className="max-w-2xl pb-16 font-light text-gray-600 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">{hero.description}</motion.p>
                        <motion.div className="flex gap-3"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 1,
                                delay: 0.4,
                                ease: [0, 0.71, 0.2, 1.01]
                            }}
                        >
                            {hero.buttons.map((button, i) =>
                                <a key={i} href={button.link}
                                    className={`inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center rounded-lg focus:ring-4 ${buttonStyles[button.type]}`}>
                                    {button.text}

                                    {button.icon &&
                                        <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>}

                                </a>
                            )}
                        </motion.div>
                    </div>
                    <div className="lg:mt-0 lg:col-span-5 lg:flex order-1 md:order-2">
                        <motion.img className="m-auto w-1/2 lg:w-full" src={hero.image} alt="Счетчик воды" width="500" height="500"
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
            <section className="bg-white px-4 dark:bg-gray-900">
                <div className="flex flex-wrap justify-between max-w-screen-xl mx-auto pb-20 items-baseline md:flex-row xl:flex-nowrap">
                    {features.map((feature, i) =>
                        <motion.div key={i} className="p-2 w-1/2 md:w-1/3 xl:w-1/6"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                duration: 1,
                                delay: 1 + i / 10,
                                ease: [0, 0.71, 0.2, 1.01]
                            }}
                        ><a href={feature.link}>
                            <div className="px-2 py-4 bg-sky-100 bg-opacity-70 rounded-md text-center text-sky-600 cursor-pointer hover:bg-opacity-50 dark:bg-gray-800 dark:text-sky-500">
                                
                                    <h3 className="md:text-lg font-black whitespace-nowrap">{feature.title.toUpperCase()}</h3>
                                
                                <p className="text-xs md:text-sm whitespace-nowrap dark:text-sky-700">{feature.description}</p>
                            </div>
                        </a>
                        </motion.div>
                    )}
                </div>
            </section>
        </>
    )
}

export default Hero;