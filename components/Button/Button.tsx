// 'use client'

interface ButtonProps {
    text: string;
    action?: React.MouseEventHandler<HTMLButtonElement>;
    type?: string;
}

const buttonStyles: { [key: string]: string; } = {
    primary: "text-white bg-sky-400 hover:bg-sky-500 focus:ring-primary-300 dark:focus:ring-primary-900",
    secondary: "text-gray-900 border border-gray-300 hover:bg-gray-100 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
}

const Button: React.FC<ButtonProps> = ({text, action, type="primary"}) => {
    
    return (
        <button className={`inline-flex w-fit items-center justify-center px-10 py-3 text-base font-medium text-center rounded-lg focus:ring-4 ${buttonStyles[type]}`} onClick={action}>{text}</button>
    )
}

export default Button;
