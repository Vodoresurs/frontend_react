'use client'

import { useEffect, useState } from "react";
import { ICity } from "@/app/interfaces/ICity";
import {useCurrentCity} from "@/app/providers/CityProvider"

// interface City {
//     id: number;
//     name: string;
//     price: string;
//     phones: string[];
// }

export default function CityChange() {

    const [ isListShowing, setIsListShowing ] = useState(false);
    const [ cities, setCities ] = useState<ICity[]>([]);
    const { currentCity, setCurrentCity } = useCurrentCity();

    useEffect(() => {
        getCitiesData();
    }, [])

    // useEffect(() => {
    //     localStorage.setItem('currentCity', JSON.stringify(currentCity));
    // }, [currentCity])

    const getCitiesData = async () => {
        try {
            const res = await fetch('https://aquapoverka.ru/api/v1/cities/')
            const cities: ICity[] = await res.json()
            if (res.status === 200) {
                setCities(cities);
            }
            return res;
        } catch (error) {
            console.log(error);
        }
    }

    const handleClick = () => {
        setIsListShowing((prevState) => !prevState);
    }

    const handleCityClick = (city: ICity) => {
        setCurrentCity(city);
        setIsListShowing((prevState) => !prevState);
    }

    return (
        <div className="relative">
            
            <div className=" cursor-pointer select-none " onClick={handleClick}> <span className="text-lg mr-2 text-dark-sea">{currentCity.name}</span><span className="underline decoration-dotted">изменить</span> </div>
            {isListShowing && <div className="absolute top-10 w-max -left-4 bg-white p-8 shadow-lg rounded-md border z-10">
                {cities
                    ? <ul className="flex flex-col h-96 whitespace-nowrap gap-6 gap-x-2 text-black flex-wrap">
                        {cities.map((city, i) => <li key={i} onClick={() => handleCityClick(city)} className="hover:text-sky-400 cursor-pointer w-40 text-base text-ellipsis overflow-hidden">{city.name}</li>)
                            
                        }
                    </ul>
                    : "Loading"}
            </div>}
        </div>
    )
} 