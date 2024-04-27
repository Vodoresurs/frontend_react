import Image from "next/image"


export default function About() {
    return (
        <>
        <div className="w-full h-[35vh] relative">
            <div className="text-white bg-dark-sea bg-opacity-80 h-full py-20">
                <Image className="object-cover mix-blend-hard-light" src="water-meter-in-water.png" fill alt=""/>
            </div>
        </div>
        
        <section className="w-full h-[60vh] bg-dark-sea/80 py-20">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="flex flex-col lg:flex-row">
                    <h2 className="mb-6 text-center text-white text-3xl font-extrabold tracking-tight leading-none whitespace-nowrap md:text-4xl xl:text-4xl dark:text-white">О компании</h2>
                    <div className="indent-6">
                        <p className="w-full ml-auto text-white lg:w-4/5 text-justify">Наша компания - это один из лидеров услуг поверки счётчиков воды в Российской Федерации. Мы обладаем государственной аккредитацией на право проведения поверочных работ и уже более 9 лет успешно работаем в области метрологии. 28 филиалов открыты в городах России. Все наши поверители обучены и лицензированы, а работа осуществляется исключительно с использованием поверенного и аттестованного оборудования.</p>
                        <p className="w-full ml-auto text-white lg:w-4/5 text-justify">Мы принимаем ответственность за качество оказываемых услуг, осуществляя передачу результатов поверки в федеральный информационный фонд (ФГИС "Аршин") в кратчайшие сроки. Это гарантирует нашим клиентам и партнерам уверенность в надежности и точности наших данных. Мы гордимся нашим опытом, профессионализмом и стремлением к постоянному совершенствованию. Наша миссия - обеспечить нашим клиентам высочайший уровень обслуживания и уверенность в качестве наших услуг. Присоединяйтесь к нам в качестве партнёров!</p>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}