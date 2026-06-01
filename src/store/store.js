import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import uiReducer from './slices/uiSlice'
import userDataReducer from './slices/userDataSlice'
export const store = configureStore({ reducer: { auth:authReducer, ui:uiReducer, userData:userDataReducer } })
