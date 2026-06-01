import { avatarColor, getInitials } from '../../utils/helpers'
const Thumbnail = ({ src, title='', duration, className='' }) => (
  <div className={`relative w-full h-full overflow-hidden ${className}`}>
    {src ? <img src={src} alt={title} className="w-full h-full object-cover" loading="lazy" />
      : <div className="w-full h-full flex items-center justify-center" style={{background:avatarColor(title)}}><span className="text-white/30 font-bold text-4xl select-none">{getInitials(title)}</span></div>}
    {duration && <span className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-xs font-medium px-1 py-0.5 rounded">{duration}</span>}
  </div>
)
export default Thumbnail
