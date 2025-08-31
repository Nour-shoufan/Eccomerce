import { createSlice } from "@reduxjs/toolkit";

const Slice= createSlice({
  name:'appSlice',
  initialState:{
    Products:[],
    favorites:[],
    detaiels:[],
    totalPrice:0
  },

  reducers:{
    addToCart:(state,action)=>{
         const isCart= state.Products.find((item)=>item.id===action.payload.id);
         if(isCart){
          isCart.quantity+= action.payload.quantity;
        isCart.totalPrice=isCart.price * isCart.quantity;
         console.log(" cart old: ", isCart.totalPrice);
         }
         else{
          state.Products.push({...action.payload, totalPrice:action.payload.quantity*action.payload.price});
           console.log("Current cart: "); // Debugging
         }
    },

decrement: (state, action) => {
  const item = state.Products.find((item) => item.id === action.payload);
  
  if (item) {
    if (item.quantity === 1) {
      // إذا كانت الكمية 1، احذف العنصر
      state.Products = state.Products.filter((prod) => prod.id !== action.payload);
      
      console.log("موجود");
    } else {
      // تقليل الكمية
      item.quantity -= 1;
      item.totalPrice-=item.price;
      console.log("غير موجود");
    }
    
  }
    console.log("غير nosda");
},
increment: (state, action) => {
  const item = state.Products.find((item) => item.id === action.payload);
  
  if (item) {
  
      // تقليل الكمية
      item.quantity += 1;
        item.totalPrice+=item.price;
      console.log("غير موجود");

    
  }
},
    removeItem:(state,action)=>{
       const item= state.Products.find((item)=>item.id===action.payload);
       
       if(item){
        //not found id
            state.Products= state.Products.filter((item)=>item.id!=action.payload);
            console.log("dssd");
         
       }
       else{
        console.log("ww");

       }
  
       
    },
    clear:(state)=>{
      state.Products=[];
    },

    addToFavorite:(state,action)=>{
      const item= state.favorites.find((item)=> item.id=== action.payload.id);
      if(!item){
        state.favorites.push({...action.payload});
      }
    },
    removeFromFavorite:(state,action)=>{
      state.favorites= state.favorites.filter((item)=> item.id!= action.payload);
    },

  clearFavorite:(state)=>{
    state.favorites=[];
  },

   showDetails:(state,action)=>{
    state.detaiels=[action.payload]
   }


  


  

  }
})

export const {addToCart, clear,removeItem,decrement,increment,showDetails} =Slice.actions;
export default Slice.reducer;