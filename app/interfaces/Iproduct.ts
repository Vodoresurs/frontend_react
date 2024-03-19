export interface IProduct {
    id: number,
    category: "Товары" | "Услуги";
    name: string;
    description: string;
    price: string;
    image: string;
}