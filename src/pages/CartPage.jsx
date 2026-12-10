import { useDispatch, useSelector } from "react-redux"
import { decreaseQty, increseQty, removeFromCart } from "../features/cart/cartSlice"



export default function CartPage() {
    const cartProducts = useSelector(state => state.cart.items)
    const dispatch = useDispatch()
    const total = cartProducts.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2)

    return (

        <main className="min-h-screen bg-gray-100 p-6 md:p-10">
            <h1 className="text-3xl font-bold text-gray-800 text-center mb-10">
                CartPage
            </h1>

            <div className="max-w-4xl mx-auto space-y-5">
                {
                    cartProducts && cartProducts.map(item => {
                        return (
                            <div key={item.id} className="bg-white rounded-2xl shadow-md p-5 flex flex-col sm:flex-row items-center gap-5 hover:shadow-lg transition duration-300">

                                <img src={item.image} className="w-24 h-28 object-contain" alt="" />

                                <div className="flex-1 text-center sm:text-left">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                                        {item.title}
                                    </h3>

                                    <div className="flex items-center justify-center sm:justify-start gap-3">
                                        <button onClick={() => dispatch(decreaseQty(item))} className="w-9 h-9 rounded-lg border border-gray-300 hover:bg-gray-100 font-bold text-lg">-</button>

                                        <span className="font-bold text-gray-700">{item.qty}</span>

                                        <button onClick={() => dispatch(increseQty(item))} className="w-9 h-9 rounded-lg border border-gray-300 hover:bg-gray-100 font-bold text-lg">+</button>
                                    </div>
                                </div>

                                <div className="text-center">
                                    <p className="text-xl font-bold text-green-600 mb-3">${item.price}</p>

                                    <button onClick={() => dispatch(removeFromCart(item))} className="bg-red-50 text-red-500 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition duration-300">
                                        Remove
                                    </button>
                                </div>

                            </div>
                        )
                    })
                }
            </div>

            <div className="max-w-4xl mx-auto mt-8 bg-white rounded-2xl shadow-md p-6 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800">
                    قیمت نهایی
                </h2>

                <span className="text-2xl font-bold text-green-600">
                    {total} $
                </span>
            </div>

        </main>

    )
}

