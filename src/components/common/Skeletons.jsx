export const Sk = ({className=''}) => <div className={`skeleton ${className}`} aria-hidden />
export const VideoCardSkeleton = () => (
  <div className="animate-fade-in">
    <Sk className="w-full aspect-video rounded-xl mb-3" />
    <div className="flex gap-3"><Sk className="w-9 h-9 rounded-full flex-shrink-0" /><div className="flex-1 space-y-2"><Sk className="h-4 w-full rounded" /><Sk className="h-4 w-3/4 rounded" /><Sk className="h-3 w-1/2 rounded" /></div></div>
  </div>
)
export const SearchSkeleton = () => (
  <div className="flex gap-4 py-4 border-b border-gray-100 dark:border-yt-border">
    <Sk className="w-72 aspect-video rounded-xl flex-shrink-0" />
    <div className="flex-1 space-y-3 pt-1"><Sk className="h-5 w-3/4 rounded" /><Sk className="h-3 w-1/3 rounded" /><Sk className="h-4 w-full rounded" /><Sk className="h-4 w-2/3 rounded" /></div>
  </div>
)
export const WatchSkeleton = () => (
  <div className="flex gap-6 p-5 flex-col lg:flex-row">
    <div className="flex-1 min-w-0"><Sk className="w-full aspect-video rounded-xl mb-4" /><Sk className="h-6 w-3/4 rounded mb-3" /><div className="flex gap-3 mb-4"><Sk className="w-10 h-10 rounded-full" /><div className="flex-1 space-y-2"><Sk className="h-4 w-40 rounded" /><Sk className="h-3 w-28 rounded" /></div></div></div>
    <div className="lg:w-96 space-y-4">{Array(5).fill(0).map((_,i)=><div key={i} className="flex gap-2"><Sk className="w-36 aspect-video rounded-lg flex-shrink-0" /><div className="flex-1 space-y-2"><Sk className="h-3 w-full rounded" /><Sk className="h-3 w-2/3 rounded" /></div></div>)}</div>
  </div>
)
