import { createSlice } from "@reduxjs/toolkit";
const cartslice=createSlice({
    name:'cart',
    initialState:[],
    reducers:{
        AddItem:(state,action)=>{
            let exist= state.find((item)=>item.id===action.payload.id)
            if(exist){
               return state.map((item)=>(item.id===action.payload.id?{...item, qty:item.qty+1}:item))
            }else{
            state.push(action.payload)
            }
        },
        Removeitem:(state,action)=>{
            return state.filter((item)=>item.id!==action.payload)
        },
        IncrementQty:(state,action)=>{
             return state.map((item)=>(item.id===action.payload?{...item,qty:item.qty+1}:item))

        },
         DecrementQty:(state,action)=>{
             return state.map((item)=>(item.id===action.payload?{...item,qty:item.qty-1}:item))

        }
    }
})

export const{AddItem, Removeitem, IncrementQty, DecrementQty}=cartslice.actions;
export default cartslice.reducer