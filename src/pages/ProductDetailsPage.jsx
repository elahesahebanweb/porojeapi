import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { useParams } from "react-router-dom"
import { addToCart } from "../features/cart/cartSlice"



export default function ProductDetailsPage() {
    const [product, setProduct] = useState({})
    const [isError, setIsError] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const { id } = useParams()
     const dispatch= useDispatch()

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((response) => {
                if (response.ok) {
                    return response.json()
                }
                throw new Error('error')
            })
            .then(data => {
                setProduct(data)
                setIsError(false)
                setIsLoading(false)
            })
            .catch(error => {
                setProduct({})
                setIsError(true)
                setIsLoading(false)
            })
    }, [])

    return (
        <main className="min-h-screen bg-gray-100 px-5 py-12 flex items-center justify-center">

    <div className="max-w-5xl w-full bg-white rounded-3xl shadow-lg p-6 md:p-10">

        <h1 className="text-3xl font-bold text-gray-800 text-center mb-10">
            Product Details
        </h1>

        {isLoading && <h3 className="text-center text-blue-600 text-lg animate-pulse">loading...</h3>}
        {isError && <h3 className="text-center text-red-500 text-lg">error</h3>}

        <div className="flex flex-col md:flex-row items-center gap-10">

            <div className="w-full md:w-1/2 bg-gray-50 rounded-2xl p-8 flex justify-center">
                <img
                    src={product.image}
                    alt=""
                    className="w-64 h-72 object-contain hover:scale-105 transition duration-300"
                />
            </div>

            <div className="w-full md:w-1/2 space-y-6">

                <h3 className="text-2xl font-bold text-gray-800 leading-relaxed">
                    {product.title}
                </h3>

                <p className="text-gray-500 leading-8 text-justify">
                    {product.description}
                </p>

                <button
                    onClick={() =>dispatch(addToCart(product))}
                    className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-xl w-full md:w-auto hover:bg-blue-700 hover:shadow-lg transition duration-300 active:scale-95"
                >
                    Add to cart
                </button>

            </div>

        </div>
    </div>

</main>
    )
}


