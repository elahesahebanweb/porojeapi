import { configureStore} from "@reduxjs/toolkit"
import createReducer from '../features/cart/cartSlice'
//cart
const Store=configureStore({
    reducer:{
        cart:createReducer
    }
})




export default Store