import { createSlice } from '@reduxjs/toolkit'
const uiSlice = createSlice({
  name:'ui',
  initialState:{isDark:true,sidebarCollapsed:false,mobileSidebarOpen:false,showNotif:false,showProfile:false},
  reducers:{
    toggleTheme:s=>{s.isDark=!s.isDark},
    toggleSidebar:s=>{s.sidebarCollapsed=!s.sidebarCollapsed},
    toggleMobileSidebar:s=>{s.mobileSidebarOpen=!s.mobileSidebarOpen},
    closeMobileSidebar:s=>{s.mobileSidebarOpen=false},
    toggleNotif:s=>{s.showNotif=!s.showNotif;s.showProfile=false},
    toggleProfile:s=>{s.showProfile=!s.showProfile;s.showNotif=false},
    closeAll:s=>{s.showNotif=false;s.showProfile=false;s.mobileSidebarOpen=false},
  }
})
export const {toggleTheme,toggleSidebar,toggleMobileSidebar,closeMobileSidebar,toggleNotif,toggleProfile,closeAll}=uiSlice.actions
export default uiSlice.reducer
