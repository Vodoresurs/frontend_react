import CityChange from "@/components/CityChange/CityChange";
import Image from "next/image";

export default function PoverkaLayout ({children}: {
    children: React.ReactNode;
}) {
    return (
        <div>
            
            {children}
        </div>
    );
}