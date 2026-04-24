import { configureStore } from "@reduxjs/toolkit";
import { todoApi } from "./todo.api";

const store =  configureStore({
    reducer: {
        [todoApi.reducerPath]: todoApi.reducer,
    },
    middleware: def => def().concat(todoApi.middleware)
})  
export default store