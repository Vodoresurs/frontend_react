'use client'

import { useState, useEffect, useMemo } from 'react'
import { IProduct } from "@/app/interfaces/Iproduct";
import { formatPrice } from '@/app/helpers/formatters';
import Image from 'next/image';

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

    if (products.length === 0) {
        return <div className="flex justify-between gap-4 py-4 items-start shrink-0">
        {[...Array(4)].map((_, i) => (
            <div key={i} role="status" className="max-w-xs p-4 border border-gray-200 rounded shadow shrink-0 animate-pulse md:p-6 dark:border-gray-700">
                <div className="flex items-center justify-center h-40 mb-4 bg-gray-300 rounded-lg dark:bg-gray-700">
                    <svg className="w-10 h-10 text-gray-200 dark:text-gray-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 20">
                        <path d="M14.066 0H7v5a2 2 0 0 1-2 2H0v11a1.97 1.97 0 0 0 1.934 2h12.132A1.97 1.97 0 0 0 16 18V2a1.97 1.97 0 0 0-1.934-2ZM10.5 6a1.5 1.5 0 1 1 0 2.999A1.5 1.5 0 0 1 10.5 6Zm2.221 10.515a1 1 0 0 1-.858.485h-8a1 1 0 0 1-.9-1.43L5.6 10.039a.978.978 0 0 1 .936-.57 1 1 0 0 1 .9.632l1.181 2.981.541-1a.945.945 0 0 1 .883-.522 1 1 0 0 1 .879.529l1.832 3.438a1 1 0 0 1-.031.988Z" />
                        <path d="M5 5V.13a2.96 2.96 0 0 0-1.293.749L.879 3.707A2.98 2.98 0 0 0 .13 5H5Z" />
                    </svg>
                </div>
                <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-48 mb-4"></div>
                <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 mb-2.5"></div>
                <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 mb-2.5"></div>
                <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                <div className="flex items-center mt-4 gap-4">
                    
                    <div>
                        <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-28 mb-2"></div>
                        
                    </div>
                    <div className="h-10 bg-gray-200 rounded-full dark:bg-gray-700 w-32 mb-2"></div>
                </div>

            </div>
            
        ))
        }
            </div>
    }

    return (
        <div className="flex flex-wrap justify-between py-4 items-start">

        {products.map((product, i) => (
            <div key={i} className="w-full md:w-1/3 lg:w-1/4 p-2 shrink-0">
                <div key={product.id} className="shrink-0 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                    <a href="#">
                        <Image className="p-5 mx-auto rounded-t-lg h-[177px] aspect-square object-contain" src={`https://aquapoverka.ru${product.image}`} alt="product image" width="177" height="177"/>
                    </a>
                    
                    <div className="flex h-1/2 flex-col justify-between gap-4 px-5 pb-5">
                    <div className="flex flex-col gap-4 h-32">
                        <a href="#">
                            <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">{product.name}</h5>
                        </a>
                        <p className="text-xs text-gray-900 dark:text-white">{product.description}</p>
                    </div>
                        <div className="flex items-center justify-between">
                            <span className="text-xl font-bold text-dark-sea dark:text-white">{formatPrice(product.price)} руб.</span>
                            <a href="#" className="text-white bg-dark-sea hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Заказать</a>
                        </div>
                    </div>
                </div>
            </div>
        ))}
        
        
      </div>
    );
}

export default ProductList;