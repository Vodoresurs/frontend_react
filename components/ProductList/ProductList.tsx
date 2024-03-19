'use client'

import { useState, useEffect, useMemo } from 'react'
import { IProduct } from "@/app/interfaces/Iproduct";

const ProductList: React.FC = () => {
    const [ products, setProducts ] = useState<IProduct[]>([]);

    useEffect(() => {
        getProductsData();
    }, [])

    const getProductsData = async () => {
        try {
            const res = await fetch('https://aquapoverka.ru/api/v1/market/')
            const data: IProduct[] = await res.json()
            if (res.status === 200) {
                setProducts(data);
            }
            return res;
        } catch (error) {
            console.log(error);
        }
    }

    if (products.length === 0) return <p>Пусто...</p>

    return (
        <div className="flex justify-between gap-4 py-4 items-start">

        {products.map(product => (
        <div key={product.id} className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img className="p-5 mx-auto rounded-t-lg h-[177px] aspect-square object-contain" src={`https://aquapoverka.ru${product.image}`} alt="product image" />
            </a>
            
            <div className="flex h-1/2 flex-col justify-between gap-4 px-5 pb-5">
              <div className="flex flex-col	gap-4 h-32">
                <a href="#">
                    <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">{product.name}</h5>
                </a>
                <p className="text-xs text-gray-900 dark:text-white">{product.description}</p>
              </div>
                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-dark-sea dark:text-white">{product.price} руб.</span>
                    <a href="#" className="text-white bg-dark-sea hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
                </div>
            </div>
        </div>
        ))}
        
        
      </div>
    );
}

export default ProductList;