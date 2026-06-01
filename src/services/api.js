import axios from 'axios'
import { MOCK_VIDEOS, MOCK_SHORTS } from '../data/mockData'
const YT_BASE = 'https://www.googleapis.com/youtube/v3'
const API_KEY = import.meta.env.VITE_YT_API_KEY || ''
export const ytApi = axios.create({ baseURL: YT_BASE, params: { key: API_KEY } })
const wait = ms => new Promise(r => setTimeout(r, ms))
export const fetchVideos = async ({ category='All', page=1 }={}) => {
  await wait(500)
  const per = 12
  const filtered = category === 'All' ? MOCK_VIDEOS : MOCK_VIDEOS.filter(v => v.category.toLowerCase().includes(category.toLowerCase()) || v.tags.includes(category.toLowerCase()))
  return { videos: filtered.slice((page-1)*per, page*per), hasMore: page*per < filtered.length }
}
export const fetchVideoById = async id => { await wait(300); return MOCK_VIDEOS.find(v=>v.id===id) ?? MOCK_VIDEOS[0] }
export const searchVideos = async q => { await wait(400); const l=q.toLowerCase(); return MOCK_VIDEOS.filter(v=>v.title.toLowerCase().includes(l)||v.channel.toLowerCase().includes(l)) }
export const fetchRecommended = async videoId => { await wait(250); return MOCK_VIDEOS.filter(v=>v.id!==videoId).slice(0,15) }
export const fetchTrending = async () => { await wait(400); return [...MOCK_VIDEOS].sort((a,b)=>b.views-a.views).slice(0,20) }
export const fetchShorts = async () => { await wait(450); return MOCK_SHORTS }
export const fetchChannelVideos = async name => { await wait(350); return MOCK_VIDEOS.filter(v=>v.channel===name) }
export const apiLogin = async ({ email, password }) => { await wait(800); if(!email||!password) throw new Error('Please fill all fields.'); return {uid:`u_${Date.now()}`,name:email.split('@')[0],email,avatar:null} }
export const apiRegister = async ({ name, email, password }) => { await wait(900); if(!name||!email||!password) throw new Error('Please fill all fields.'); return {uid:`u_${Date.now()}`,name,email,avatar:null} }
export const apiLogout = async () => { await wait(200) }
