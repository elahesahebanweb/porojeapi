import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Layout({ children }) {
    const countProducts = useSelector(state => state.cart.items.length)

    return (
        <>
        <header className="bg-white shadow-md border-b border-gray-200 px-6 md:px-12 py-5 flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-50">
    
            <Link to={'/'} className="text-2xl font-extrabold text-blue-700 tracking-wide hover:text-blue-900 transition">
                ReduxShop
            </Link>
    
            <div className="flex items-center gap-8">
                <Link to={'/'} className="text-gray-700 font-semibold hover:text-blue-600 transition duration-300">
                    Home
                </Link>
    
                <Link to={'/cart'} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 hover:shadow-lg transition duration-300">
                    Cart ( {countProducts} )
                </Link>
            </div>
    
        </header>
    
        <div className="w-full min-h-screen bg-gray-50">
            {children}
        </div>
    
        <footer className="bg-gray-900 text-gray-300 border-t-2 border-blue-600 py-7 text-center">
            <p className="font-medium tracking-wide">
                Developed By elahe saheban!
            </p>
            <p className="text-sm text-gray-500 mt-2">
            elahe saheban.
            </p>
        </footer>
    </>
    )
}



