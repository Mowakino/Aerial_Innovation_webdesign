const drones = [
    { id:'skyvision-x7', name:'SkyVision X7', tag:'Flagship', price:4999,
        img:'assets/products/skyvision-x7.jpg',
        desc:'Flagship 8K cinematography drone with advanced stabilization and long-range capabilities.',
        specs:['8K Video','360° Gimbal','45 min Flight','10 km Range'] },
    { id:'aerialpro-series', name:'AerialPro Series', tag:'Professional', price:3499,
        img:'assets/products/aerialpro-series.jpg',
        desc:'Cinema-grade color profiles, RAW capture, modular payloads for professionals.',
        specs:['Cinema Color','RAW Capture','Weather Resistant','Modular'] },
    { id:'rescue-r1', name:'Rescue Drone R1', tag:'Search & Rescue', price:4299,
        img:'assets/products/rescue-r1.jpg',
        desc:'Thermal imaging, night vision, emergency beacon and all-weather operation.',
        specs:['Thermal Imaging','Night Vision','Emergency Beacon','All-Weather'] },
    { id:'agri-scout', name:'AgriScout A2', tag:'Agriculture', price:2199,
        img:'assets/products/agri-scout.jpg',
        desc:'Multispectral imaging for crop health, automated field mapping, yield predictions.',
        specs:['Multispectral','Field Mapping','Auto Missions','NDVI Analysis'] },
    { id:'inspector-v', name:'Inspector V', tag:'Inspection', price:2799,
        img:'assets/products/inspector-v.jpg',
        desc:'Long-range inspection drone with LiDAR/thermal sensor compatibility for infrastructure.',
        specs:['Long Range','LiDAR Compatible','Thermal Sensors','RTK GPS'] }
];

const stores = [
    {
        id:'jci', name:'JCI Official Store',
        logo:'assets/logos/jci.png',
        note:'Fast shipping',
        action:'checkout' 
    },
    {
        id:'amazon', name:'Amazon',
        logo:'assets/logos/amazon.svg',
        note:'Trusted seller',
        action:'redirect'
    },
    {
        id:'tokopedia', name:'Tokopedia',
        logo:'assets/logos/tokopedia.svg',
        note:'Reliable stock',
        action:'redirect'
    }
];

const urlParams = new URLSearchParams(location.search);
const id = urlParams.get('product') || 'skyvision-x7';
const prod = drones.find(d => d.id === id);

if (prod) {
    document.getElementById('pImg').src = prod.img;
    document.getElementById('pTag').textContent = prod.tag;
    document.getElementById('pTitle').textContent = prod.name;
    document.getElementById('pDesc').textContent = prod.desc;
    document.getElementById('pPrice').textContent = '$' + prod.price.toLocaleString();
    document.getElementById('pSpecs').innerHTML = prod.specs.map(s => `<span class="pill">${s}</span>`).join('');
}

const listEl = document.getElementById('platformList');
function renderPlatforms(cat = 'all') {
    if (!listEl) return;
    listEl.innerHTML = '';
    stores
        .filter(s => cat === 'all' || s.id === cat)
        .forEach(s => {
            listEl.innerHTML += `
            <div class="platform">
                <div class="plat-left">
                    <img class="plat-logo" src="${s.logo}">
                    <div>
                        <div class="plat-name">${s.name}</div>
                        <div class="plat-info">${s.note}</div>
                    </div>
                </div>
                <button class="btn-buy" data-act="${s.action}" data-store="${s.id}">Buy</button>
            </div>`;
        });
}
renderPlatforms();


const filtersEl = document.getElementById('filters');
if (filtersEl) {
    filtersEl.addEventListener('click', e => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        renderPlatforms(chip.dataset.cat);
    });
}

const header = document.getElementById('header');
if (header) {
    window.addEventListener('scroll', () => {
        if (scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });
}

const backdrop = document.getElementById('modalBackdrop');
const closeModal = () => backdrop.classList.remove('open');

const closeBtn = document.getElementById('closeModal');
if(closeBtn) closeBtn.onclick = closeModal;

if(backdrop) {
    backdrop.addEventListener('click', e => { 
        if (e.target === backdrop) closeModal(); 
    });
}

const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
    checkoutBtn.onclick = () => {
        backdrop.classList.add('open');
    };
}

document.body.addEventListener('click', e => {
    // Handle tombol Redirect (Amazon/Tokopedia)
    const redirectBtn = e.target.closest('[data-act="redirect"]');
    if (redirectBtn) {
        alert("Simulation only: would redirect to " + redirectBtn.dataset.store);
        return;
    }

    // Handle tombol Checkout di Sidebar (JCI Official Store)
    const checkoutSideBtn = e.target.closest('[data-act="checkout"]');
    if (checkoutSideBtn) {
        backdrop.classList.add('open'); // Membuka modal yang sama
    }
});


const form = document.getElementById('form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Your purchase is submitted. Thank you!");
        closeModal();
    });
}