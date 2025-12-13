let posts = [
    { id:'p1', title:'Best camera setting for SkyVision X7?',
        cat:'cinema', author:'Rico', role:'verified',
        img:'assets/products/skyvision-x7.jpg',
        desc:'Anyone have recommended settings for cinematic shots?',
        likes:63, views:209, time:'2d ago' },

    { id:'p2', title:'Battery issue on Rescue R1',
        cat:'rescue', author:'EmergencyOps', role:'official',
        img:'assets/products/rescue-r1.jpg',
        desc:'Battery drains too fast during night missions.',
        likes:42, views:188, time:'5d ago' },

    { id:'p3', title:'AgriScout A2 mapping tips',
        cat:'agriculture', author:'Maya', role:'user',
        img:'assets/products/agri-scout.jpg',
        desc:'Looking for best practices using NDVI.',
        likes:25, views:130, time:'1d ago' },

    { id:'p4', title:'Inspector V lidar payload',
        cat:'inspection', author:'InfraTech', role:'verified',
        img:'assets/products/inspector-v.jpg',
        desc:'Compatible sensor recommendations?',
        likes:33, views:162, time:'3d ago' },

    { id:'p5', title:'Any accessories for X7?',
        cat:'general', author:'Liam', role:'user',
        img:'assets/products/skyvision-x7.jpg',
        desc:'Looking for ND filter, spare blades, etc.',
        likes:18, views:90, time:'1d ago' },
];

let loaded = 0;
const batch = 3;
let activeCat = 'all';

const grid = document.getElementById('postGrid');
const search = document.getElementById('search');
const sort = document.getElementById('sort');

function metric(icon, n){
    return `<span>${icon}${n}</span>`;
}

function roleBadge(r){
    if(r==='official') return `<span class="badge official">Official</span>`;
    if(r==='verified') return `<span class="badge verified">Verified</span>`;
    return `<span class="badge user">User</span>`;
}

function render(){
    let cat = activeCat;
    let q = search.value.trim().toLowerCase();
    let sorted = [...posts];
    
    if(sort.value==='popular') sorted.sort((a,b)=>b.likes - a.likes);
    if(sort.value==='newest') sorted.sort((a,b)=>a.time.localeCompare(b.time));

    let filtered = sorted.filter(p=>
        (cat==='all'||p.cat===cat) &&
        (p.title+p.desc).toLowerCase().includes(q)
    );

    const slice = filtered.slice(0,loaded);
    grid.innerHTML = slice.map(p=>`
        <div class="card" data-id="${p.id}">
            <img class="thumb" src="${p.img}">
            <div class="card-body">
                <span class="cat-tag">${p.cat}</span>
                <div class="title">${p.title}</div>
                <div class="meta">${roleBadge(p.role)} • ${p.time}</div>

                <div class="metrics">
                    ${metric('<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5c0-2.28 1.77-4.05 4.05-4.05c1.9 0 3.55 1.23 4.17 2.99h1.56c.62-1.76 2.27-2.99 4.17-2.99C20.23 4.45 22 6.22 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>',p.likes)}
                    ${metric('<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12,4.5C7,4.5 2.73,7.61 1,12c1.73,4.39 6,7.5 11,7.5c5,0 9.27-3.11 11-7.5C21.27,7.61 17,4.5 12,4.5z M12,17c-2.76,0 -5-2.24 -5-5s2.24-5 5-5s5,2.24 5,5S14.76,17 12,17z"></path></svg>',p.views)}
                </div>
            </div>
        </div>`).join('');
}

function loadMore(){
    loaded += batch;
    render();
}

loadMore();

document.getElementById('filters').addEventListener('click',e=>{
    const chip=e.target.closest('.chip');
    if(!chip) return;
    document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
    chip.classList.add('active');
    activeCat=chip.dataset.cat;
    loaded=batch;
    render();
});

search.addEventListener('input',()=>{loaded=batch;render()});
sort.addEventListener('change',()=>{loaded=batch;render()});

const marker=document.getElementById('loadMarker');
let obs=new IntersectionObserver(e=>{
    if(e[0].isIntersecting && loaded<posts.length){
        setTimeout(loadMore,300);
    }
});
obs.observe(marker);

const backdrop=document.getElementById('modalBackdrop');
const close=document.getElementById('closeModal');
close.onclick=()=>backdrop.classList.remove('open');
backdrop.addEventListener('click',ev=>{if(ev.target===backdrop)backdrop.classList.remove('open')});

document.getElementById('postGrid').addEventListener('click',e=>{
    const card=e.target.closest('.card');
    if(!card) return;
    const p=posts.find(x=>x.id===card.dataset.id);
    document.getElementById('mImg').src=p.img;
    document.getElementById('mTitle').textContent=p.title;
    document.getElementById('mDesc').textContent=p.desc;
    document.getElementById('mMeta').textContent=p.author + " • " + p.time;
    document.getElementById('viewFull').onclick=()=>location.href='forum-post.html?id='+p.id;
    backdrop.classList.add('open');
});

window.addEventListener('scroll',()=>document.getElementById('header').classList.toggle('scrolled',scrollY>50));