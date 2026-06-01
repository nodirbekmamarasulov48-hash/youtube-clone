import { createSlice } from '@reduxjs/toolkit'
import { MOCK_NOTIFICATIONS } from '../../data/mockData'
const genId = () => `id_${Date.now()}_${Math.random().toString(36).slice(2,7)}`
const userDataSlice = createSlice({
  name:'userData',
  initialState:{
    likedVideos:[],dislikedVideos:[],watchHistory:[],subscriptions:[],
    playlists:[{id:'p1',title:'Watch Later',videos:[],updatedAt:'2 days ago'},{id:'p2',title:'Coding Tutorials',videos:[],updatedAt:'1 week ago'},{id:'p3',title:'Design Inspiration',videos:[],updatedAt:'3 days ago'}],
    notifications:MOCK_NOTIFICATIONS,
  },
  reducers:{
    toggleLike(s,{payload:v}){const i=s.likedVideos.findIndex(x=>x.id===v.id);if(i>=0)s.likedVideos.splice(i,1);else{s.likedVideos.unshift(v);s.dislikedVideos=s.dislikedVideos.filter(x=>x.id!==v.id)}},
    toggleDislike(s,{payload:v}){const i=s.dislikedVideos.findIndex(x=>x.id===v.id);if(i>=0)s.dislikedVideos.splice(i,1);else{s.dislikedVideos.unshift(v);s.likedVideos=s.likedVideos.filter(x=>x.id!==v.id)}},
    addToHistory(s,{payload:v}){s.watchHistory=[v,...s.watchHistory.filter(x=>x.id!==v.id)]},
    removeFromHistory(s,{payload:id}){s.watchHistory=s.watchHistory.filter(v=>v.id!==id)},
    clearHistory(s){s.watchHistory=[]},
    toggleSubscription(s,{payload:ch}){if(s.subscriptions.includes(ch))s.subscriptions=s.subscriptions.filter(c=>c!==ch);else s.subscriptions.unshift(ch)},
    createPlaylist(s,{payload:title}){s.playlists.push({id:genId(),title,videos:[],updatedAt:'Just now'})},
    markNotifRead(s,{payload:id}){const n=s.notifications.find(n=>n.id===id);if(n)n.read=true},
    markAllRead(s){s.notifications.forEach(n=>{n.read=true})},
  }
})
export const {toggleLike,toggleDislike,addToHistory,removeFromHistory,clearHistory,toggleSubscription,createPlaylist,markNotifRead,markAllRead}=userDataSlice.actions
export default userDataSlice.reducer
