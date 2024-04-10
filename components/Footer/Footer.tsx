import Image from "next/image"
import Link from "next/link";

const Footer:React.FC = () => {
    return (
        <footer className="mt-10 bg-white dark:bg-gray-800">
            <div className="flex flex-col md:flex-row items-center justify-between max-w-screen-xl m-auto py-10 px-4 gap-4">
                <div className="flex gap-4 items-start">
                    <Image className="mt-1" src={`/mail.svg`} alt="logo" width="30" height="30"/>
                    <div>
                        <span className="font-bold block">Напишите нам</span>
                        <a href="mailto:info@aquapoverka.ru" className="block">info@aquapoverka.ru</a>
                    </div>
                </div>
                <ul className="flex flex-wrap justify-between gap-2 text-gray-500">
                        <li><Link href="/" className="whitespace-nowrap">Главная</Link></li>
                        <li><Link href="/poverka" className="whitespace-nowrap">Заказать поверку</Link></li>
                        <li><Link href="/about" className="whitespace-nowrap">О компании</Link></li>
                        <li><Link href="/contact" className="whitespace-nowrap">Контакты</Link></li>
                </ul>
            </div>
            <div className="bg--slate-100 border-slate-100 border-t px-4 dark:bg-gray-900 dark:border-gray-700">
                <div className="flex flex-col md:flex-row items-center gap-4 justify-between max-w-screen-xl m-auto py-4 items-center text-slate-400 ">
                    <div className="md:w-1/6">
                        <Image src={`/Logo_site_slate.svg`} alt="logo" width="200" height="200"/>
                    </div>
                    <span className="text-center">2024 | Единая региональная метрологическая служба</span>
                    <ul className="flex gap-2 w-1/6 justify-center md:justify-end">
                        <li><a href="https://vk.com/"><Image src={`/vk_logo.svg`} alt="logo" width="20" height="20"/></a></li>
                        <li><a href="https://t.me/"><Image src={`/tg_logo.svg`} alt="logo" width="20" height="20"/></a></li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default Footer;