const $=s=>document.querySelectorAll(s),get=k=>{try{return localStorage[k]}catch{}},put=(k,v)=>{try{localStorage[k]=v}catch{}};
const sel=document.getElementById('level');
const show=()=>$('[data-band]').forEach(e=>e.hidden=e.dataset.band!==(sel.value==='c'?'c':sel.value<9?'m':'h'));
sel.value=get('level')||'6';sel.onchange=()=>{put('level',sel.value);show()};show();
const root=document.documentElement;if(get('theme'))root.dataset.theme=get('theme');
document.getElementById('theme').onclick=()=>{const d=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;put('theme',root.dataset.theme=d?'light':'dark')};
$('.copy').forEach(b=>b.onclick=()=>navigator.clipboard.writeText(b.nextElementSibling.textContent).then(()=>b.textContent='Copied'));
const q=document.getElementById('q');if(q)q.oninput=()=>$('li').forEach(l=>l.hidden=!l.textContent.toLowerCase().includes(q.value.toLowerCase()));
