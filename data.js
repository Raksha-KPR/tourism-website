
const DEMO_POSTS = [
  {id:'p1',title:'Panambur Sunrise: A Photographers Guide',author:'Arjun',date:'2025-10-02',category:'Beaches',destination:'Panambur',excerpt:'Early-morning light, soft sands and freshly made neer dosa.',image:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=60',content:`<p>Panambur welcomes you with a horizon that seems to go on forever. I woke up at 5 AM and walked along the shore...</p><img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=60" alt="Panambur sunrise">`,tags:['Beaches','Photography']},
  {id:'p2',title:'Hidden Food Gems of Kudla',author:'Maya',date:'2025-08-15',category:'Food',destination:'City Center',excerpt:'A food trail through local alleys and fish market flavours.',image:'https://images.unsplash.com/photo-1543353071-087092ec393a?w=1200&q=60',content:`<p>Kudla's food is a blend of Konkani, Tulu and coastal flavours. From ghee roast to mutton sukka...</p><img src="https://images.unsplash.com/photo-1543353071-087092ec393a?w=1200&q=60" alt="street food">`,tags:['Food','Local']},
  {id:'p3',title:'A Walk Through Chapel: St. Aloysius',author:'Leela',date:'2025-06-20',category:'Culture',destination:'City Center',excerpt:'Baroque paintings and quiet corners — history on every wall.',image:'https://images.unsplash.com/photo-1528039122154-660e16b17b00?w=1200&q=60',content:`<p>The chapel is a jewel, painted ceilings and stories of missionaries. Tips for visitors include times and respectful attire...</p><img src="https://images.unsplash.com/photo-1528039122154-660e16b17b00?w=1200&q=60" alt="chapel">`,tags:['Culture','History']}
];

const DEMO_GUIDES = [
  {id:'g1',name:'Ravi Kumar',bio:'Local guide with 10+ years experience leading cultural and food walks.',expertise:['Food','Culture'],email:'ravi@kudla.example',posts:['p2']},
  {id:'g2',name:'Fatima B',bio:'Nature and sunrise walks specialist, love showing birding spots.',expertise:['Beaches','Nature'],email:'fatima@kudla.example',posts:['p1']}
];
const K_POSTS = 'nk_posts_v1';
const K_GUIDES = 'nk_guides_v1';
const K_USERS = 'nk_users_v1';

function loadPosts(){
  const raw = localStorage.getItem(K_POSTS);
  if(!raw) { localStorage.setItem(K_POSTS, JSON.stringify(DEMO_POSTS)); return DEMO_POSTS.slice(); }
  try{return JSON.parse(raw);}catch(e){return DEMO_POSTS.slice();}
}
function savePosts(posts){ localStorage.setItem(K_POSTS, JSON.stringify(posts)); }

function loadGuides(){
  const raw = localStorage.getItem(K_GUIDES);
  if(!raw){ localStorage.setItem(K_GUIDES, JSON.stringify(DEMO_GUIDES)); return DEMO_GUIDES.slice(); }
  try{return JSON.parse(raw);}catch(e){return DEMO_GUIDES.slice();}
}
function saveGuides(g){ localStorage.setItem(K_GUIDES, JSON.stringify(g)); }

function loadUsers(){
  const raw = localStorage.getItem(K_USERS);
  if(!raw){ localStorage.setItem(K_USERS, JSON.stringify([])); return []; }
  try{return JSON.parse(raw);}catch(e){return []}
}
function saveUsers(u){ localStorage.setItem(K_USERS, JSON.stringify(u)); }


function loadComments(postId){ return JSON.parse(localStorage.getItem('nk_comments_'+postId) || '[]'); }
function saveComments(postId,arr){ localStorage.setItem('nk_comments_'+postId, JSON.stringify(arr)); }


function currentUser(){ return JSON.parse(localStorage.getItem('nk_current_user')||'null'); }
function signIn(user){ localStorage.setItem('nk_current_user', JSON.stringify(user)); }
function signOut(){ localStorage.removeItem('nk_current_user'); }
