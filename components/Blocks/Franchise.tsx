import { CheckCircleIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline'
import Image from "next/image";
import Button from '../Button/Button';
import { formatPhone } from '@/app/helpers/formatters';

const franchise = {
    main: {
        title: "Франшиза поверка счетчиков воды",
        description: "Получите подробную консультацию по телефону или e-mail:",
        contacts: {
            phone: "+79066764160",
            email: "info@aquapoverka.ru"
        },
        features: [
            "Окупаемость 2-3 месяца",
            "Чистая прибыль с 1-го месяца работы",
            "Доход от 100 тыс.рублей в месяц"
        ],
    },
    details: {
        title: "Что входит в франшизу",
        description: "Мы собрали полную базу знаний, по всем аспектам работы: организация бизнес процессов, общение с клиентами, поиск партнеров,запуск рекламных компаний и т.д. В базе хранятся все необходимые документы для работы, материалы для рекламы и прочее.",
        list: [
            {
                title: "Аккредитация на осуществление деятельности",
                text: "Полный комплект документов для осуществления легитимной деятельности по поверке счетчиков"
            },
            {
                title: "Полное техническое сопровождение и поддержка на всех этапах",
                text: "Мы на связи в любое время, все вопросы решаем вместе и оперативно. За вами будет закреплен менеджер с большим опытом работы"
            },
            {
                title: "SEO сайт",
                text: "Многостраничный сайт с мобильной версией. Сайтом занимается отдельный SEO - специалист, и комплексно продвигает по определенному городу, чтобы вы получали больше клиентов"
            },
            {
                title: "Обучающие материалы",
                text: "Обучение по развитию компании как в онлайн так и в оффлайн направлении. Так же работа с потенциальными партнерами, регламент проведения переговоров, скрипты и т.д."
            },
            {
                title: "Доступ к базе нормативных материалов",
                text: "Доступ к обучающей базе знаний, вырезки из законов, положений и основам методик поверки"
            },
            {
                title: "Юридическое сопровождение",
                text: "Помощь во всех юридических аспектах: от регистрации ИП до составления всевозможных договоров и писем"
            },
            {
                title: "Оптимизированный Landing page",
                text: "Лендинг, оптимизирован и удобно разработан под все устрайства. Многие упускают это из вида, и теряют трафик с мобильных устройств"
            },
            {
                title: "Фирменный стиль и все полиграфические материалы",
                text: "Готовый брендбук от визиток и до листовок. Все разработано и готово к печати"
            },
            
        ]
    }
    
}

// const phone = franchise.main.contacts.phone.replace(/\D+/g, '').replace(/(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})/, '+$1 ($2) $3-$4-$5');

const Franchise = () => {
    return (
        <section id="franchise" className="w-full m-auto bg-gray-100 mt-20 ">
        <div className="bg-dark-sea/80 py-14 text-white px-4">
          <div className="max-w-screen-xl mx-auto ">
            <h2 className="pb-8 text-3xl font-extrabold  tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">{franchise.main.title}</h2>
            <div className="flex flex-col w-full md:flex-row-reverse gap-8">
              <div className="w-full md:w-1/2">
                <Image className="w-full float-bottom rounded-xl object-cover " src="/business-ad.png" alt="франшиза" width="500" height="500"></Image>
              </div>
              <div className="w-full md:w-1/2">
                <div className="flex flex-col gap-3 mb-10 ">

                  <div>
                    {franchise.main.features.map((feature, i) => 
                        <div key={i}>
                            <div className="rounded-xl p-2 inline-flex items-center gap-2 hover:bg-opacity-20">
                            <CheckCircleIcon className="h-12 w-12 rounded-xl p-2 bg-white/10" />
                                <p>{feature}</p>
                            </div>
                        </div>
                    )}
                  </div>
                </div>

                <p className="pb-4">{franchise.main.description}</p>
                <div className="flex items-baseline text-xl font-extrabold gap-8">
                    <div className="flex items-center">
                      <PhoneIcon className="h-6 w-6"/>
                      <a className="px-2" href={`tel:${franchise.main.contacts.phone}`}>{formatPhone(franchise.main.contacts.phone)}</a>
                    </div>
                    <div className="flex items-center">
                      <EnvelopeIcon className="h-6 w-6"/>
                      <a className="px-2" href={`mailto:${franchise.main.contacts.email}`}>{franchise.main.contacts.email}</a>
                    </div>
                  </div>
              </div>
              
              
            </div>
            
          </div>
        </div>

        <div id="franchiseDetails" className="max-w-screen-xl mx-auto py-10 px-4 dark:bg-gray-900 dark:text-white">
          <details>
            <summary className="cursor-pointer list-none text-center">
                    <span className='inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center rounded-lg focus:ring-4 text-gray-900 border border-gray-300 hover:bg-gray-100 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800' >Что входит в фрашнизу</span>
            </summary>
            <h2 className="py-8 text-dark-sea text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">{franchise.details.title}</h2>
            <p className="pb-4 text-gray-500">{franchise.details.description}</p>
            <div className="flex flex-wrap">
              {franchise.details.list.map((item, i) => 
                  <div key={i} className="w-full md:w-1/2 py-2 md:px-2">
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                          <h3 className="font-semibold mb-4">{item.title}</h3>
                          <p className="text-gray-500">{item.text}</p>
                      </div>
                  </div>
              )}
          </div>
          </details>
          
          
        </div>
      </section>
    )
}

export default Franchise;