import { CheckCircleIcon, EnvelopeIcon, UserIcon, ClipboardDocumentCheckIcon, ArrowLongRightIcon, ArrowLongDownIcon, BanknotesIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline'
import { Fragment } from 'react'

const steps = [
    {
        text: "Подача заявки",
        icon: "envelope"
    },
    {
        text: "Консультация от эксперта",
        icon: "person"
    },
    {
        text: "Подготовка договора и документов",
        icon: "doc"
    },
    {
        text: "Оплата услуг",
        icon: "money"
    },
    {
        text: "Получение документов",
        icon: "docSigned"
    },
]

const renderStepIcon = (icon: string) => {
    switch (icon) {
        case "envelope":
            return <EnvelopeIcon className="h-8 w-8"/>
        case "doc":
            return <ClipboardDocumentIcon className="h-8 w-8"/>
        case "person":
            return <UserIcon className="h-8 w-8"/>
        case "money":
            return <BanknotesIcon className="h-8 w-8"/>
        case "docSigned":
            return <ClipboardDocumentCheckIcon className="h-8 w-8"/>
    
        default:
            return <CheckCircleIcon className="h-8 w-8"/>
    }
}

const Steps = () => {
    return (
        <section className="w-full bg-dark-sea/80 py-12">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row">
          <h2 className="mb-6 text-center text-white text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Схема работы с нами</h2>
          <p className="w-full mx-auto text-white mb-10 lg:w-3/5">Для успешного прохождения аккредитации наша компания рекомендует воспользоваться консультационными услугами специализированной фирмы, которая занимается аккредитацией ежедневно. При поддержке опытных профессионалов ваше предприятие, специализирующееся на установке счетчиков для учета воды, быстро и без проблем получит соответствующий аттестат и сможет приступить к своей деятельности.</p>
        </div>
      
      
      <div>
        <div className="flex flex-col items-center py-10 md:flex-row">
          {steps.map((step, i) => (
              <Fragment key={step.text}>
                  <div className="w-full text-center p-3 md:w-1/5">
                      <div className="bg-gray-300 text-dark-sea rounded-lg flex items-center justify-center border border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                          <div className="w-1/3 bg-transparent h-20 flex items-center justify-center icon-step">
                              {renderStepIcon(step.icon)}
                          </div>
                          <div className="w-2/3 bg-gray-200 h-24 flex flex-col items-center justify-center px-1 rounded-r-lg body-step dark:bg-gray-800 dark:text-gray-200">
                              <h2 className="font-bold text-sm">{step.text}</h2>
                          </div>
                      </div>
                  </div>
                  {(i != steps.length-1) && <div key={i} className="flex-1 flex items-center justify-center">
                      <ArrowLongRightIcon className="hidden h-8 w-8 text-gray-300 md:block dark:text-gray-900" />
                      <ArrowLongDownIcon className="h-8 w-8 text-gray-300 md:hidden" />
                  </div>}
              </Fragment>
          ))}
          {/* <div className="w-1/5 text-center px-3">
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
          </div> */}
        </div>
      </div>
      </div>
    </section>
    )
}

export default Steps;