import { MOCK_CATEGORIES } from '../../data/mockData'
const CategoryChips = ({ selected, onSelect }) => (
  <div className="flex gap-2 px-4 lg:px-6 py-3 overflow-x-auto scrollbar-hide sticky top-14 z-40 bg-white dark:bg-yt-dark border-b border-gray-100 dark:border-yt-border">
    {MOCK_CATEGORIES.map(cat => (
      <button key={cat} className={`chip ${selected===cat?'active':''}`} onClick={()=>onSelect(cat)} aria-pressed={selected===cat}>{cat}</button>
    ))}
  </div>
)
export default CategoryChips
