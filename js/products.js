const drones = [
    {
        id:'skyvision-x7',
        name:'SkyVision X7',
        tag:'Flagship',
        price:4999,
        img:'assets/products/skyvision-x7.jpg',
        desc:'Flagship 8K cinematography drone with advanced stabilization and long-range capabilities.',
        specs:['8K Video','360° Gimbal','45 min Flight','10 km Range'],
        flight:'45 min'
    },
    {
        id:'aerialpro-series',
        name:'AerialPro Series',
        tag:'Professional',
        price:3499,
        img:'assets/products/aerialpro-series.jpg',
        desc:'Cinema-grade color profiles, RAW capture, modular payloads for professionals.',
        specs:['Cinema Color','RAW Capture','Weather Resistant','Modular'],
        flight:'38 min'
    },
    {
        id:'rescue-r1',
        name:'Rescue Drone R1',
        tag:'Search & Rescue',
        price:4299,
        img:'assets/products/rescue-r1.jpg',
        desc:'Thermal imaging, night vision, emergency beacon and all-weather operation.',
        specs:['Thermal Imaging','Night Vision','Emergency Beacon','All-Weather'],
        flight:'30 min'
    },
    {
        id:'agri-scout',
        name:'AgriScout A2',
        tag:'Agriculture',
        price:2199,
        img:'assets/products/agri-scout.jpg',
        desc:'Multispectral imaging for crop health, automated field mapping, yield predictions.',
        specs:['Multispectral','Field Mapping','Auto Missions','NDVI Analysis'],
        flight:'42 min'
    },
    {
        id:'inspector-v',
        name:'Inspector V',
        tag:'Inspection',
        price:2799,
        img:'assets/products/inspector-v.jpg',
        desc:'Long-range inspection drone with LiDAR/thermal sensor compatibility for infrastructure.',
        specs:['Long Range','LiDAR Compatible','Thermal Sensors','RTK GPS'],
        flight:'50 min'
    }
];

const container = document.getElementById('productsList');
const countEl = document.getElementById('count');

function formatPrice(n){ return '$' + n.toLocaleString(); }

function createCard(d){
    const el = document.createElement('article');
    el.className = 'product-card';
    el.innerHTML = `
        <div class="product-media">
            <img src="${d.img}" alt="${d.name}" loading="lazy" />
            <div class="product-tag">${d.tag}</div>
        </div>
        <div class="product-body">
            <div>
                <div class="product-title">${d.name}</div>
                <div class="product-sub">${d.desc}</div>
            </div>

            <div class="price-row">
                <div class="price">${formatPrice(d.price)}</div>
                <div style="color:var(--text-gray);font-weight:600">${d.flight} • ${d.specs[0]}</div>
            </div>

            <div class="specs">
                ${d.specs.map(s=>`<span class="spec-pill">${s}</span>`).join('')}
            </div>

            <div class="btn-row">
                <button class="btn primary" data-action="open" data-id="${d.id}">Quick View</button>
                <button class="btn secondary" onclick="location.href='store.html?product=${d.id}'">Buy / Store</button>
            </div>
        </div>
        
    `;
    return el;
}

function render(list){
    container.innerHTML='';
    list.forEach(item=>container.appendChild(createCard(item)));
    countEl.textContent = list.length;
}

render(drones);

const search = document.getElementById('search');
let activeCat = 'all';

function applyFilter(){
    const q = search.value.trim().toLowerCase();
    const filtered = drones.filter(d=>{
        const inCat = (activeCat==='all') || (d.tag.toLowerCase().includes(activeCat));
        const inText = (d.name+' '+d.desc+' '+d.specs.join(' ')+' '+d.tag).toLowerCase().includes(q);
        return inCat && inText;
    });
    render(filtered);
}

search.addEventListener('input', applyFilter);

document.getElementById('filters').addEventListener('click', e=>{
    const chip = e.target.closest('.chip');
    if(!chip) return;
    document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
    chip.classList.add('active');
    activeCat = chip.dataset.cat;
    applyFilter();
});

const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) header.classList.add('scrolled'); else header.classList.remove('scrolled');
});

const modalBackdrop = document.getElementById('modalBackdrop');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalFeatures = document.getElementById('modalFeatures');
const modalTag = document.getElementById('modalTag');
const modalFlight = document.getElementById('modalFlight');
const modalBuyBtn = document.getElementById('modalBuy');

let currentProductId = null;

document.body.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-action="open"]');
    if(!btn) return;
    const id = btn.dataset.id;
    const data = drones.find(x=>x.id===id);
    if(!data) return;
    openModal(data);
});

function openModal(data){
    currentProductId = data.id;
    modalImg.src = data.img;
    modalTitle.textContent = data.name;
    modalDesc.textContent = data.desc;
    modalPrice.textContent = formatPrice(data.price);
    modalTag.textContent = data.tag;
    modalFlight.textContent = data.flight;
    modalFeatures.innerHTML = data.specs.map(s=>`<li>${s}</li>`).join('');
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden','false');
}

document.getElementById('closeModal').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e)=>{ if(e.target===modalBackdrop) closeModal(); });

modalBuyBtn.addEventListener('click', ()=>{
    if(currentProductId){
        window.location.href = `store.html?product=${currentProductId}`;
    }
});

function closeModal(){
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden','true');
    setTimeout(()=>{ modalImg.src = ''; }, 220);
}

document.addEventListener('keydown', (e)=>{
    if(e.key==='Escape') closeModal();
});