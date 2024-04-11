import Image from "next/image";
import { EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import { formatPhone } from '@/app/helpers/formatters';


const business = {
    title: "Покупка готового бизнеса по поверке счётчиков",
    text: "",
    contacts: {
        phone: "+79507453445",
        email: "info@aquapoverka.ru"
    },
    features: [
        "Действующее, официально зарегистрированное юридическое лицо со всеми необходимыми документами, расчетным счетом в банке, системой удаленного доступа к счетам и т.д.",
        "Аккредитация на право проведения ПОВЕРКИ в системе Росаккредитации",
        "Необходимое переносное оборудование для проведения метрологических работ",
        "Паспорта, инструкция по эксплуатации, свидетельство о поверке, аттестат аккредитации на эталонное оборудование"
    ]
}


const Business = () => {
    return (
        <section id="firm" className="bg-gray-100 dark:bg-gray-900 py-14 px-4">
          <div className="max-w-screen-xl mx-auto ">
            <h2 className="pb-8 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">{business.title}</h2>
            <div className="flex flex-col w-full md:flex-row-reverse gap-8">
              <div className="w-full md:w-1/2">
                <Image className="w-full float-bottom rounded-xl object-cover " src="/business-ad.png" alt="франшиза" width="500" height="500"></Image>
              </div>
              <div className="w-full md:w-1/2">
              <div className="flex flex-wrap">
              {business.features.map((item, i) => 
                        <div key={i} className="w-full py-2 md:px-2">
                            <div className="bg-white rounded-xl p-4 shadow-sm dark:bg-gray-800">
                                <p className="text-gray-500 dark:text-gray-400">{item}</p>
                            </div>
                        </div>
                    )}
                </div>

                <p className="pb-4">{business.text}</p>
                <div className="flex flex-col lg:flex-row items-center text-xl font-extrabold gap-8">
                    <div className="flex items-center">
                      <PhoneIcon className="h-6 w-6"/>
                      <a className="px-2" href={`tel:${business.contacts.phone}`}>{formatPhone(business.contacts.phone)}</a>
                    </div>
                    <div className="flex items-center">
                      <EnvelopeIcon className="h-6 w-6"/>
                      <a className="px-2" href={`mailto:${business.contacts.email}`}>{business.contacts.email}</a>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </section>
    )
}

export default Business;