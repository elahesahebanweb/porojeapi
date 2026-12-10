import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function HomePage() {
    const [Products, setProduucts] = useState([])
    const [isError, setisError] = useState(false)
    const [isLoading, setisLoading] = useState(true)
    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then((response) => {
                if (response.ok) {
                    return response.json()
                }
                throw new Error('error')
            })
            .then(data => {
                setProduucts(data)
                setisError(false)
                setisLoading(false)

            })
            .catch(error => {
                setProduucts([])
                setisError(true)
                setisLoading(false)
            })
    }, [])

    return (
        <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-5 py-12">
            {isLoading && <h>loading....</h>}
            {isError && <h>error..</h>}

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {
                    Products && Products.map(item => {
                        return (
                            <div key={item.id} className="group bg-white rounded-3xl p-5 shadow-md border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                                <img
                                    src={item.image}
                                    alt=""
                                    className="w-full h-[230px] object-contain group-hover:scale-110 transition duration-500"></img>

                                <h3 className="text-base font-bold text-gray-800 leading-7 line-clamp-2 min-h-[56px] mb-5">
                                    {item.title}
                                </h3>

                                <p className="text-xl font-extrabold text-blue-600">
                                    ${item.price}
                                </p>
                                <Link className="border px-4 py-1" to={`/Product/${item.id}`}>view</Link>
                            </div>
                        )
                    })
                }
            </div>
        </main>

    )
}

















