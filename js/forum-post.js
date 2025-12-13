const posts=[
    {id:'p1',title:'Best camera setting for SkyVision X7?',cat:'cinema',author:'Rico',role:'verified',
     img:'assets/products/skyvision-x7.jpg',
     desc:'Anyone have recommended settings for cinematic shots?',
     likes:63,views:209,time:'2d ago',
     replies:[{author:'Liam',text:'Try D-Log profile. Great dynamic range.'}]
    },
    {id:'p2',title:'Battery issue on Rescue R1',cat:'rescue',author:'EmergencyOps',role:'official',
     img:'assets/products/rescue-r1.jpg',
     desc:'Battery drains too fast during night missions.',
     likes:42,views:188,time:'5d ago',
     replies:[{author:'TechGuy',text:'Check firmware update v2.1'}]
    },
    {id:'p3',title:'AgriScout A2 mapping tips',cat:'agriculture',author:'Maya',role:'user',
     img:'assets/products/agri-scout.jpg',
     desc:'Looking for best practices using NDVI.',
     likes:25,views:130,time:'1d ago',replies:[]},
    {id:'p4',title:'Inspector V lidar payload',cat:'inspection',author:'InfraTech',role:'verified',
     img:'assets/products/inspector-v.jpg',
     desc:'Compatible sensor recommendations?',
     likes:33,views:162,time:'3d ago',replies:[]},
    {id:'p5',title:'Any accessories for X7?',cat:'general',author:'Liam',role:'user',
     img:'assets/products/skyvision-x7.jpg',
     desc:'Looking for ND filter, spare blades, etc.',
     likes:18,views:90,time:'1d ago',replies:[]}
];

const id=new URLSearchParams(location.search).get('id');
const p=posts.find(x=>x.id===id)||posts[0];
// render
document.getElementById('img').src=p.img;
document.getElementById('title').textContent=p.title;
document.getElementById('author').textContent=p.author;
document.getElementById('time').textContent=p.time;
document.getElementById('desc').textContent=p.desc;
document.getElementById('likes').textContent=p.likes;
document.getElementById('views').textContent=p.views+" •";

const role=document.getElementById('role');
role.textContent=p.role;
role.classList.add(p.role);

document.getElementById('likeBtn').onclick=()=>{
    p.likes++;
    document.getElementById('likes').textContent=p.likes;
};

const replyList=document.getElementById('replyList');
function renderReplies(){
    replyList.innerHTML=p.replies.map(r=>`
    <div class="comment">
        <span class="author">${r.author}</span>
        <div class="text">${r.text}</div>
    </div>`).join('');
}
renderReplies();

document.getElementById('replyBtn').onclick=()=>{
    const input=document.getElementById('replyInput');
    const val=input.value.trim();
    if(!val) return;
    p.replies.push({author:'You',text:val});
    input.value='';
    renderReplies();
};

window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>50));