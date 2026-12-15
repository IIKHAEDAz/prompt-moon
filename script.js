
for(const d of document.querySelectorAll('details')){
const b=document.createElement('button'),p=d.querySelector('pre'),s=d.querySelector('summary')
d.before(b)
d.ontoggle=()=>s.textContent=d.open?'ซ่อนพรอมต์':'ดูพรอมต์เต็ม'
const label='<svg viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5q0-2-3-2H6Q3 3 3 6v6q0 3 2 3"/></svg>คัดลอกพรอมต์'
b.innerHTML=label;b.setAttribute('aria-live','polite')
let timer
b.onclick=async()=>{
clearTimeout(timer)
try{await navigator.clipboard.writeText(p.textContent)}
catch{
const t=document.createElement('textarea');t.value=p.textContent;t.style='position:fixed;top:0;opacity:0';document.body.append(t);t.select()
let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove()
if(!ok){d.open=true;getSelection().selectAllChildren(p);b.textContent='เลือกข้อความแล้ว กดคัดลอกเองได้เลย';timer=setTimeout(()=>b.innerHTML=label,5000);return}
}
b.textContent='✓ คัดลอกแล้ว';timer=setTimeout(()=>b.innerHTML=label,2200)
}
}
