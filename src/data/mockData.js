const CHANNELS = ['TechWithTim','MrBeast','Linus Tech Tips','Veritasium','Kurzgesagt','MKBHD','3Blue1Brown','Fireship','Traversy Media','The Coding Train','TED','Lex Fridman','Numberphile','Computerphile','Kevin Powell']
const TITLES = ['Why I Quit My Job to Code Full Time','I Built a Full Stack App in 24 Hours','The Secret Algorithm That Runs Everything','You Won\'t Believe What AI Can Do Now','Building YouTube from Scratch in React','10 CSS Tricks That Changed My Life','How the Internet Actually Works','I Learned Python in 7 Days','Why TypeScript is Taking Over the World','The Math Behind Neural Networks','Mastering React in 2024 Full Course','AWS vs Azure vs Google Cloud','I Made $10000 with One App','The Best Laptop for Programmers 2024','Linux is BETTER Than Windows','Docker Explained in 100 Seconds','Understanding REST APIs','GraphQL vs REST','Next.js 14 Full Tutorial','Stop Using useState']
const TIMES = ['1 hour ago','3 hours ago','2 days ago','1 week ago','2 weeks ago','1 month ago','3 months ago']
const DURATIONS = ['3:24','5:12','8:47','12:33','15:22','22:10','45:07','1:02:33','2:15','18:44']
const CATS = ['Technology','Gaming','Music','Education','Entertainment','Science & Tech']
const TAGS_ALL = ['programming','tech','tutorial','coding','javascript','python','react','webdev','ai','ml']
const rng = (max, min=0) => Math.floor(Math.random()*(max-min))+min
const pick = arr => arr[rng(arr.length)]
const makeVideo = i => ({
  id: `v${i}`, title: TITLES[i%TITLES.length], channel: CHANNELS[i%CHANNELS.length],
  handle: `@${CHANNELS[i%CHANNELS.length].toLowerCase().replace(/\s+/g,'')}`,
  views: rng(5000000,10000), time: pick(TIMES), duration: DURATIONS[i%DURATIONS.length],
  likes: rng(200000,1000), dislikes: rng(5000,100), subscribers: rng(10000000,1000),
  category: pick(CATS), tags: TAGS_ALL.slice(i%TAGS_ALL.length,(i%TAGS_ALL.length)+3),
  verified: i%3!==0, thumbnail: null,
  description: `Deep dive into ${TITLES[i%TITLES.length].toLowerCase()}.\n\nWe cover everything from basics to advanced.\n\nChapters:\n0:00 Intro\n2:30 Setup\n8:45 Core Concepts\n18:00 Advanced\n30:00 Conclusion\n\n#coding #tutorial`,
  comments: [
    {id:`c1-${i}`,author:'Alex Dev',text:'This video completely changed how I think about this topic!',likes:1240,time:'2 days ago'},
    {id:`c2-${i}`,author:'CodeNinja42',text:'Been looking for this exact tutorial. Subscribed!',likes:867,time:'1 week ago'},
    {id:`c3-${i}`,author:'DesignPro',text:'Best content on YouTube right now, no cap.',likes:432,time:'3 days ago'},
    {id:`c4-${i}`,author:'TechGuru99',text:"I've watched this 3 times and still learn something new!",likes:289,time:'5 hours ago'},
  ],
})
export const MOCK_VIDEOS = Array.from({length:40},(_,i)=>makeVideo(i))
const SHORT_TITLES = ['React Tip in 60s','Python One-Liner','CSS Grid Hack','Git Command You Need','Docker in 60s','Linux Tips','JS Destructuring','API Patterns','Debug Like a Pro','Git Rebase vs Merge','VSCode Extensions','Terminal Pro Tips','TypeScript in 30s','Async/Await Magic','CSS Variables 101','npm Tricks','Vim Basics','Shell Scripting']
export const MOCK_SHORTS = Array.from({length:18},(_,i)=>({id:`s${i}`,title:SHORT_TITLES[i%SHORT_TITLES.length],views:rng(2000000,50000),likes:rng(50000,1000),channel:CHANNELS[i%CHANNELS.length],duration:`0:${rng(59,10)}`,thumbnail:null}))
export const MOCK_CATEGORIES = ['All','Music','Gaming','News','Live','Mixes','Cooking','Podcasts','React','Python','AI','Tech','Science','Sports','Comedy','Travel']
export const MOCK_NOTIFICATIONS = [
  {id:1,channel:'MrBeast',text:'MrBeast uploaded: "I Gave $1,000,000 To Random People"',time:'2 hours ago',read:false},
  {id:2,channel:'Linus Tech Tips',text:'Linus Tech Tips posted a new video',time:'5 hours ago',read:false},
  {id:3,channel:'Veritasium',text:'Veritasium went live: "Science Explained"',time:'1 day ago',read:true},
  {id:4,channel:'Kurzgesagt',text:'Kurzgesagt uploaded: "The Fermi Paradox"',time:'2 days ago',read:true},
  {id:5,channel:'3Blue1Brown',text:'3Blue1Brown posted about linear algebra',time:'3 days ago',read:true},
]
