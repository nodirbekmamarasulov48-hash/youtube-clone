import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiLogin, apiRegister, apiLogout } from '../../services/api'
export const loginThunk    = createAsyncThunk('auth/login',    (c,{rejectWithValue})=>apiLogin(c).catch(e=>rejectWithValue(e.message)))
export const registerThunk = createAsyncThunk('auth/register', (c,{rejectWithValue})=>apiRegister(c).catch(e=>rejectWithValue(e.message)))
export const logoutThunk   = createAsyncThunk('auth/logout',   ()=>apiLogout())
const authSlice = createSlice({
  name:'auth', initialState:{user:null,loading:false,error:null},
  reducers:{clearError:s=>{s.error=null}},
  extraReducers:b=>{
    const p=s=>{s.loading=true;s.error=null}
    const r=(s,a)=>{s.loading=false;s.error=a.payload}
    b.addCase(loginThunk.pending,p).addCase(loginThunk.fulfilled,(s,a)=>{s.loading=false;s.user=a.payload}).addCase(loginThunk.rejected,r)
     .addCase(registerThunk.pending,p).addCase(registerThunk.fulfilled,(s,a)=>{s.loading=false;s.user=a.payload}).addCase(registerThunk.rejected,r)
     .addCase(logoutThunk.fulfilled,s=>{s.user=null})
  }
})
export const {clearError}=authSlice.actions
export default authSlice.reducer
