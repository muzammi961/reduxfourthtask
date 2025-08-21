import { createSlice } from "@reduxjs/toolkit";


let slice=createSlice({
    name:'count',
    initialState:{count:0},
    reducers:{
        inc(state,action){
            state.count+=1
        },
        dec(state,action){
            state.count-=1
        },
    }
})

export const {inc,dec}=slice.actions
export default slice.reducer