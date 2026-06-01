const Toggle = ({ on=false, onChange }) => (
  <button role="switch" aria-checked={on} onClick={()=>onChange(!on)} className={`toggle-track ${on?'on':''}`}>
    <div className="toggle-thumb" />
  </button>
)
export default Toggle
