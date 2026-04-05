console.log(" Loving Homes");

// SCROLL ANIMATIONS
const obs1 = new IntersectionObserver((entries) => {
  entries.forEach((e,i) => {
    if(e.isIntersecting){
      setTimeout(()=>e.target.classList.add('visible'),i*100);
      obs1.unobserve(e.target);
    }
  });
},{threshold:0.1});

// COUNTERS
const obs2 = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(!e.isIntersecting) return;
    const el=e.target, target=+el.dataset.target, suffix=el.dataset.suffix||'';
    let count=0, step=Math.ceil(target/60);
    const t=setInterval(()=>{
      count=Math.min(count+step,target);
      el.textContent=count+suffix;
      if(count>=target) clearInterval(t);
    },25);
    obs2.unobserve(el);
  });
},{threshold:0.5});

// MODALS
const MODALS = {booking:'bookingModal',spa:'spaModal',vet:'vetModal',outdoor:'outdoorModal',package:'packageModal'};
const SELECTS = {booking:'roomSelect',spa:'serviceSelect',vet:'vetSelect',outdoor:'outdoorSelect',package:'packageSelect'};

function openModal(k,v){
  const el=document.getElementById(MODALS[k]);
  if(!el) return;
  el.style.display='flex';
  const s=document.getElementById(SELECTS[k]);
  if(s && v) s.value=v;
  document.body.style.overflow='hidden';
}
function closeModal(k){
  const el=document.getElementById(MODALS[k]);
  if(el) el.style.display='none';
  document.body.style.overflow='';
}

const openBooking=v=>openModal('booking',v), closeBooking=()=>closeModal('booking');
const openSpaBooking=v=>openModal('spa',v), closeSpaBooking=()=>closeModal('spa');
const openVetBooking=v=>openModal('vet',v), closeVetBooking=()=>closeModal('vet');
const openOutdoorBooking=v=>openModal('outdoor',v), closeOutdoorBooking=()=>closeModal('outdoor');
const openPackageBooking=v=>openModal('package',v), closePackageBooking=()=>closeModal('package');

const confirmBooking=e=>{e.preventDefault();showSuccess('تم تأكيد الحجز! 🐾');closeBooking()};
const confirmSpaBooking=e=>{e.preventDefault();showSuccess('تم تأكيد حجز الخدمة! ✨');closeSpaBooking()};
const confirmVetBooking=e=>{e.preventDefault();showSuccess('تم تأكيد الحجز مع الطبيب! 🩺');closeVetBooking()};
const confirmOutdoorBooking=e=>{e.preventDefault();showSuccess('تم تأكيد حجز النشاط! 🌿');closeOutdoorBooking()};
const confirmPackageBooking=e=>{e.preventDefault();showSuccess('تم تأكيد حجز الحزمة! 🎉');closePackageBooking()};

// TOAST
function showSuccess(m){showToast(m,'success')} 
function showError(m){showToast(m,'error')}
function showToast(msg,type='success'){
  document.querySelector('.toast')?.remove();
  const t=document.createElement('div');
  t.className='toast';
  t.innerHTML=`<span>${type==='success'?'✅':'⚠️'}</span><span>${msg}</span>`;
  Object.assign(t.style,{
    position:'fixed',bottom:'30px',left:'50%',
    transform:'translateX(-50%) translateY(100px)',
    background:type==='success'?'#0d2144':'#3b1a1a',
    color:'#fff',padding:'14px 26px',borderRadius:'50px',
    zIndex:'9999',display:'flex',gap:'10px',direction:'rtl',
    transition:'transform .4s,opacity .4s'
  });
  document.body.appendChild(t);
  setTimeout(()=>t.style.transform='translateX(-50%) translateY(0)',10);
  setTimeout(()=>{
    t.style.opacity='0';
    t.style.transform='translateX(-50%) translateY(50px)';
    setTimeout(()=>t.remove(),400);
  },3000);
}

// SEARCH DATA
const searchPages=[
  {title:'الرئيسية',url:'index.html'},
  {title:'الغرف والمرافق',url:'rooms.html'},
  {title:'المنتجع',url:'spa.html'},
  {title:'البيطري',url:'vet.html'},
  {title:'الأنشطة',url:'outdoor.html'},
  {title:'الحزم',url:'packages.html'},
  {title:'مخصص',url:'custom.html'},
  {title:'تواصل',url:'contact.html'},
];

function openSearch(){
  const o=document.getElementById('searchOverlay');
  const i=document.getElementById('searchInput');
  const r=document.getElementById('searchResults');
  if(!o) return;
  o.classList.add('active');
  if(i) i.value='';
  if(r) r.innerHTML='<div style="color:#b8c7df">اكتب اسم الصفحة للبحث، مثل: الغرف، الحزم، الأنشطة...</div>';
  setTimeout(()=>i?.focus(),100);
}

function closeSearch(){
  const o=document.getElementById('searchOverlay');
  const i=document.getElementById('searchInput');
  const r=document.getElementById('searchResults');
  if(o) o.classList.remove('active');
  if(i) i.value='';
  if(r) r.innerHTML='';
}

// EVENTS
document.addEventListener('click',e=>{
  if(e.target.classList.contains('modal')){
    e.target.style.display='none';
    document.body.style.overflow='';
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    document.querySelectorAll('.modal').forEach(m=>m.style.display='none');
    document.body.style.overflow='';
    closeSearch();
  }
});

// INIT
document.addEventListener('DOMContentLoaded',()=>{

  document.querySelectorAll('.fade-in').forEach(el=>obs1.observe(el));
  document.querySelectorAll('.stat-number[data-target]').forEach(c=>obs2.observe(c));

  // SEARCH
  const input=document.getElementById('searchInput');
  if(input){
    input.addEventListener('input',()=>{
      const q=input.value.trim().toLowerCase();
      const res=document.getElementById('searchResults');
      if(!q){
        res.innerHTML='<div style="color:#b8c7df">اكتب اسم الصفحة للبحث، مثل: الغرف، الحزم، الأنشطة...</div>';
        return;
      }
      const m=searchPages.filter(p=>p.title.toLowerCase().includes(q));
      res.innerHTML=m.length
        ? m.map(p=>`<a href="${p.url}">${p.title}</a>`).join('')
        : '<span>لا توجد نتائج</span>';
    });
  }

  // FONT SIZE
  let fontSize=parseFloat(localStorage.getItem('font')||'1');
  const applyFont=s=>{
    document.documentElement.style.fontSize=(s*16)+'px';
    localStorage.setItem('font',s);
  };
  applyFont(fontSize);

  document.getElementById('btnZoomIn').onclick=()=>{if(fontSize<1.5)applyFont(fontSize+=0.1);};
  document.getElementById('btnZoomOut').onclick=()=>{if(fontSize>0.7)applyFont(fontSize-=0.1);};

  // 🌙 THEME (النظيف النهائي)
  const btnTheme=document.getElementById('btnTheme');
  let isLight=localStorage.getItem('theme')==='light';

  const applyTheme=on=>{
    document.body.classList.toggle('light-mode',on);
    btnTheme.textContent=on?'🌙':'☀️';
  };

  applyTheme(isLight);

  btnTheme.onclick=()=>{
    isLight=!isLight;
    applyTheme(isLight);
    localStorage.setItem('theme',isLight?'light':'dark');
  };

});
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-content form').forEach(form => {
    form.style.display = 'grid';
    form.style.gridTemplateColumns = '1fr';
    form.style.gap = '12px';
    form.style.width = '100%';

    form.querySelectorAll('input, select, textarea, button, .form-group, .row, .form-row, .inline-fields, .booking-row').forEach(el => {
      el.style.width = '100%';
      el.style.maxWidth = '100%';
      el.style.boxSizing = 'border-box';
    });

    form.querySelectorAll('.row, .form-row, .inline-fields, .booking-row').forEach(row => {
      row.style.display = 'grid';
      row.style.gridTemplateColumns = '1fr';
      row.style.gap = '12px';
    });
  });
});
const btnTheme = document.getElementById('btnTheme');

// عند تحميل الصفحة
if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light-mode');
  btnTheme.textContent = '🌙';
}

// عند الضغط
btnTheme.onclick = () => {
  document.body.classList.toggle('light-mode');

  if (document.body.classList.contains('light-mode')) {
    localStorage.setItem('theme', 'light');
    btnTheme.textContent = '🌙';
  } else {
    localStorage.setItem('theme', 'dark');
    btnTheme.textContent = '☀️';
  }
};