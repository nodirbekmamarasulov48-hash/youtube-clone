import { avatarColor, getInitials } from '../../utils/helpers'
const Avatar = ({ src, name='', size=36, className='' }) => {
  if (src) return <img src={src} alt={name} className={`rounded-full object-cover ${className}`} style={{width:size,height:size,flexShrink:0}} />
  return <div className={`rounded-full flex items-center justify-center font-bold text-white select-none ${className}`} style={{width:size,height:size,fontSize:size*0.38,background:avatarColor(name),flexShrink:0}}>{getInitials(name)}</div>
}
export default Avatar
