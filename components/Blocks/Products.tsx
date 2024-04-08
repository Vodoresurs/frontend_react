import ProductList from "../ProductList/ProductList"

const Products = () => {
    return (
        <section id="products" className="w-full bg-gray-100 mb-20 py-16 dark:bg-gray-900">
            <div className="max-w-screen-xl mx-auto">
                <h2 className="p-8 text-center text-gray-600 text-3xl font-extrabold tracking-tight leading-none md:text-4xl xl:text-4xl dark:text-white">Оборудование</h2>

                <ProductList />
            </div>
        </section>
    )
}

export default Products;