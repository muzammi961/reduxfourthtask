import {configureStore} from '@reduxjs/toolkit'
import slice from './slicesection'
let store=configureStore({
    reducer:{
        data:slice
    }
})

export default store