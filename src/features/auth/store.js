import { configureStore } from "@reduxjs/toolkit";
import auth from "../auth/authSlice.js"

let store = configureStore({
    reducer : {auth}
})

export default store