export const fmtCount = n => {
  if (!n && n !== 0) return '0'
  if (n >= 1e9) return `${(n/1e9).toFixed(1)}B`
  if (n >= 1e6) return `${(n/1e6).toFixed(1)}M`
  if (n >= 1e3) return `${(n/1e3).toFixed(0)}K`
  return String(n)
}
const COLORS = ['#e53e3e','#dd6b20','#d69e2e','#38a169','#3182ce','#805ad5','#d53f8c','#00b5d8']
export const avatarColor = (s='') => COLORS[s.charCodeAt(0) % COLORS.length]
export const getInitials = (s='') => s.slice(0,2).toUpperCase()
export const genId = () => `id_${Date.now()}_${Math.random().toString(36).slice(2,7)}`
export const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(()=>fn(...a), ms) } }
