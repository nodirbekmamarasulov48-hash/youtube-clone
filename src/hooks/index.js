import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeAll } from '../store/slices/uiSlice'
export const useTheme = () => {
  const isDark = useSelector(s => s.ui.isDark)
  useEffect(() => { document.documentElement.classList.toggle('dark', isDark) }, [isDark])
  return isDark
}
export const useInView = (callback, options = { threshold: 0.1 }) => {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => { if(entry.isIntersecting) callback() }, options)
    if(ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [callback])
  return ref
}
export const useOutsideClick = (ref, callback) => {
  useEffect(() => {
    const h = e => { if(ref.current && !ref.current.contains(e.target)) callback() }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [ref, callback])
}
export const useDebounce = (value, delay=400) => {
  const [d, setD] = useState(value)
  useEffect(() => { const t=setTimeout(()=>setD(value),delay); return ()=>clearTimeout(t) }, [value, delay])
  return d
}
export const useCloseAll = () => { const dispatch=useDispatch(); return ()=>dispatch(closeAll()) }
