{
const root=document.documentElement;let l='en';
try{l=localStorage.getItem('bs-lang')||((navigator.language||'').toLowerCase().startsWith('zh')?'zh':'en')}catch(e){}
const set=v=>{root.dataset.lang=v;root.lang=v==='zh'?'zh-Hant':'en';const tt=document.querySelector('meta[name=title-'+v+']');if(tt)document.title=tt.content;
 document.querySelectorAll('.lang').forEach(b=>b.textContent=v==='zh'?'English':'中文');try{localStorage.setItem('bs-lang',v)}catch(e){}};
set(l);
document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>set(root.dataset.lang==='zh'?'en':'zh')));
const s=document.querySelector('.shelf');
if(s){const step=d=>s.scrollBy({left:d*(s.querySelector('a').offsetWidth+22)*2,behavior:'smooth'});
 document.querySelector('[data-prev]').addEventListener('click',()=>step(-1));
 document.querySelector('[data-next]').addEventListener('click',()=>step(1));
 s.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});}
const f=document.getElementById('enq');
if(f){
 // Where enquiries go. Set by form-config.js. Empty endpoint: the form opens an email draft instead.
 const C=window.ENQ||{};
 const msg=document.getElementById('fmsg');
 const zh=()=>root.dataset.lang==='zh';
 const say=(en,z,ok)=>{msg.textContent=zh()?z:en;msg.className='fmsg '+(ok?'ok':'err')};
 f.addEventListener('submit',async e=>{
  e.preventDefault();
  const d={name:f.name.value.trim(),contact:f.contact.value.trim(),type:(f.querySelector('[name=type]:checked')||{}).value||'',message:f.message.value.trim()};
  if(!d.name||!d.contact){say('Please fill in your name and how to reach you.','請填寫名字及聯絡方法。');(d.name?f.contact:f.name).focus();return}
  if(!d.type){say('Please choose what you need.','請選擇你需要甚麼。');f.querySelector('[name=type]').focus();return}
  const btn=f.querySelector('button');btn.disabled=true;
  try{
   if(C.mode==='google'&&C.endpoint){
    const p=new URLSearchParams();for(const k in C.fields){p.append(C.fields[k],d[k]||'-')}
    await fetch(C.endpoint,{method:'POST',mode:'no-cors',body:p});
   }else if(C.endpoint){
    const r=await fetch(C.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.assign({subject:'New enquiry from billionstudio.app'},C.extra||{},d))});
    if(!r.ok)throw new Error(r.status);
   }else{
    location.href='mailto:info@billionstudio.app?subject='+encodeURIComponent('Enquiry: '+(d.type||'project'))+'&body='+encodeURIComponent([d.name,d.contact,'',d.message].join(String.fromCharCode(10)));
    btn.disabled=false;return;
   }
   f.reset();say('Thank you. We will get back to you soon.','多謝！我們會盡快回覆你。',true);
  }catch(err){say('Sorry, that did not send. Please email info@billionstudio.app.','抱歉，未能送出，請電郵至 info@billionstudio.app。')}
  btn.disabled=false;
 });
}
}
