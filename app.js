
(function(){
  document.getElementById('year') && (document.getElementById('year').innerText = new Date().getFullYear());
  
  const cu = currentUser();
  const authLink = document.getElementById('auth-link');
  if(authLink){ authLink.textContent = cu? (cu.name+' (Sign out)') : 'Login'; authLink.href = cu? '/dashboard.html':'/login.html'; if(cu){ authLink.addEventListener('click', (e)=>{ if(confirm('Sign out?')){ signOut(); location.href='/index.html' } }) }}


  const path = location.pathname.split('/').pop();
  if(path===''||path==='index.html') initIndex();
  if(path==='blog.html') initBlog();
  if(path==='post.html') initPost();
  if(path==='create_post.html') initCreatePost();
  if(path==='guides.html') initGuides();
  if(path==='guide.html') initGuide();
  if(path==='login.html') initAuth();
  if(path==='dashboard.html') initDashboard();

  
  function initIndex(){
    const container = document.getElementById('featured');
    if(!container) return;
    const posts = loadPosts();
    container.innerHTML = `<h3>Featured posts</h3>` + posts.slice(0,3).map(p=>`<article class="post-card"><img class="post-thumb" src="${p.image}" /><div><strong>${p.title}</strong><div class="muted">by ${p.author} • ${p.date}</div><p class="muted">${p.excerpt}</p><div style="margin-top:8px"><a class="tag btn" href="/post.html?id=${p.id}">Read</a></div></div></article>`).join('');
  }


  function initBlog(){
    const postsEl = document.getElementById('posts-list');
    const search = document.getElementById('search');
    const filter = document.getElementById('filter');
    const posts = loadPosts();
    function renderList(){
      const q = (search && search.value||'').toLowerCase();
      const f = (filter && filter.value)||'All';
      const filtered = posts.filter(p=> (f==='All' || p.category===f) && (!q || (p.title+p.excerpt+(p.tags||[]).join(' ')).toLowerCase().includes(q)) );
      postsEl.innerHTML = filtered.map(p=>`<article class="post-card card"><img class="post-thumb" src="${p.image}" alt=""><div><strong>${p.title}</strong><div class="muted">by ${p.author} • ${p.date} • <span class="tag">${p.category}</span></div><p class="muted">${p.excerpt}</p><div style="margin-top:8px"><a class="tag" href="/post.html?id=${p.id}">Read more</a></div></div></article>`).join('') || '<div class="muted">No posts</div>';
    }
    renderList();
    search && search.addEventListener('input', renderList);
    filter && filter.addEventListener('change', renderList);
  }

  
  function initPost(){
    const id = new URLSearchParams(location.search).get('id');
    const posts = loadPosts();
    const p = posts.find(x=>x.id===id);
    const container = document.getElementById('post-content');
    if(!container) return;
    if(!p){ container.innerHTML = '<div class="card">Post not found</div>'; return; }
    const comments = loadComments(p.id);
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h2 style="margin:0">${p.title}</h2><div class="muted">by ${p.author} • ${p.date}</div></div><div><a class="btn" href="/blog.html">Back</a></div></div>
      <div style="margin-top:12px">${p.content}</div>
      <div style="margin-top:10px" class="tags">${(p.tags||[]).map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      <section style="margin-top:14px"><h3>Comments</h3><div id="comments-list">${comments.map(c=>`<div class="comment"><strong>${escapeHtml(c.name)}</strong> <div class="muted" style="font-size:12px">${c.date}</div><div style="margin-top:6px">${escapeHtml(c.text)}</div></div>`).join('')|| '<div class="muted">No comments yet — be the first!</div>'}</div>
      <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px"><input id="cname" placeholder="Your name"><textarea id="ctext" placeholder="Write a comment"></textarea><button class="btn" id="csubmit">Submit Comment</button></div></section>
    `;
    document.getElementById('csubmit').addEventListener('click', ()=>{
      const name = document.getElementById('cname').value.trim();
      const text = document.getElementById('ctext').value.trim();
      if(!name||!text) return alert('Please enter name and comment');
      comments.unshift({name,text,date:new Date().toLocaleString()});
      saveComments(p.id,comments);
      location.reload();
    });
  }

  
  function initCreatePost(){
    const publish = document.getElementById('publish-btn');
    if(!publish) return;
    publish.addEventListener('click', ()=>{
      const title = document.getElementById('np-title').value.trim();
      const author = document.getElementById('np-author').value.trim() || (currentUser() && currentUser().name) || 'Guest';
      const category = document.getElementById('np-category').value.trim() || 'General';
      const destination = document.getElementById('np-destination').value.trim() || 'Unknown';
      const image = document.getElementById('np-image').value.trim() || '';
      const excerpt = document.getElementById('np-excerpt').value.trim();
      const content = document.getElementById('np-content').value.trim();
      if(!title||!content) return alert('Title and content required');
      const posts = loadPosts();
      const id = 'p'+Date.now();
      const p = {id,title,author,date:new Date().toISOString().split('T')[0],category,destination,excerpt,image,content,tags:[]};
      posts.unshift(p); savePosts(posts);
      location.href = '/post.html?id='+id;
    });
  }

  
  function initGuides(){
    const list = document.getElementById('guides-list');
    if(!list) return;
    const guides = loadGuides();
    list.innerHTML = guides.map(g=>`<div class="card" style="display:flex;gap:12px;align-items:center"><div class="avatar">${g.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div><div style="flex:1"><strong>${g.name}</strong><div class="muted">${g.bio}</div><div style="margin-top:8px"><a class="tag" href="/guide.html?id=${g.id}">View profile</a></div></div></div>`).join('');
  }

  function initGuide(){
    const id = new URLSearchParams(location.search).get('id');
    const guides = loadGuides();
    const g = guides.find(x=>x.id===id);
    const cont = document.getElementById('guide-profile');
    if(!cont) return;
    if(!g){ cont.innerHTML = '<div class="card">Guide not found</div>'; return; }
    const posts = loadPosts();
    cont.innerHTML = `<div style="display:flex;gap:12px;align-items:center"><div class="avatar" style="width:96px;height:96px">${g.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div><div><h2 style="margin:0">${g.name}</h2><div class="muted">${g.expertise.join(' • ')}</div><div style="margin-top:8px"><a class="tag" href="mailto:${g.email}">Contact</a></div></div></div><div class="card" style="margin-top:12px"><h3>About</h3><p class="muted">${g.bio}</p></div><div class="card" style="margin-top:12px"><h3>Posts by ${g.name}</h3>${(g.posts||[]).map(pid=>{const p=posts.find(x=>x.id===pid);return p?`<div style="margin-top:8px"><strong>${p.title}</strong><div class="muted">${p.excerpt}</div><div style="margin-top:6px"><a class="tag" href="/post.html?id=${p.id}">Read</a></div></div>`:''}).join('')}</div>`;
  }

  
  function initAuth(){
    const signup = document.getElementById('signup');
    const signin = document.getElementById('signin');
    const msg = document.getElementById('auth-msg');
    if(signup) signup.addEventListener('click', ()=>{
      const email = document.getElementById('email').value.trim();
      const name = document.getElementById('name').value.trim() || 'Guest';
      const role = document.getElementById('role').value || 'visitor';
      if(!email) return alert('Enter email');
      const users = loadUsers();
      if(users.find(u=>u.email===email)) { msg.innerText='Email already registered — sign in.'; return; }
      const user = {id:'u'+Date.now(),email,name,role}; users.push(user); saveUsers(users); signIn(user); location.href='/dashboard.html';
    });
    if(signin) signin.addEventListener('click', ()=>{
      const email = document.getElementById('email').value.trim();
      if(!email) return alert('Enter email');
      const users = loadUsers();
      const user = users.find(u=>u.email===email);
      if(!user){ msg.innerText='User not found — sign up?'; return; }
      signIn(user); location.href='/dashboard.html';
    });
  }


  function initDashboard(){
    const cont = document.getElementById('dashboard');
    const user = currentUser();
    if(!user){ alert('Please sign in to access dashboard'); location.href = '/login.html'; return; }
    const posts = loadPosts();
    cont.innerHTML = `<h2>Dashboard</h2><div class="muted">Signed in as <strong>${user.name}</strong> (${user.role})</div><div style="margin-top:12px;display:grid;grid-template-columns:1fr 320px;gap:12px"><div class="card"><h3>Your Posts</h3>${posts.filter(p=>p.author===user.name || user.role==='blogger').map(p=>`<div style="margin-top:8px"><strong>${p.title}</strong><div class="muted">${p.date}</div><div style="margin-top:6px"><a class="tag" href="/post.html?id=${p.id}">View</a> <a class="tag" href="/create_post.html?edit=${p.id}">Edit</a> <a class="tag" href="#" data-id="${p.id}" class="delete">Delete</a></div></div>`).join('')||'<div class="muted">No posts yet</div>'}</div><aside class="card"><h3>Quick actions</h3><a class="btn" href="/create_post.html">Create new post</a></aside></div>`;

    
    cont.addEventListener('click',(e)=>{ if(e.target && e.target.matches('[data-id]')){ const id=e.target.getAttribute('data-id'); if(confirm('Delete post?')){ const all=loadPosts().filter(p=>p.id!==id); savePosts(all); location.reload(); }}});
  }


  function escapeHtml(s){ if(!s) return ''; return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'); }

})();
