const $=s=>document.getElementById(s), ar=document.documentElement.lang==='ar', v=$('player'),list=$('list'),msg=$('msg');
let url,marks=[];
const time=t=>new Date(t*1000).toISOString().slice(11,23);
function draw(){
 list.replaceChildren();
 marks.forEach((m,i)=>{
 let item=document.createElement('li'),jump=document.createElement('button'),del=document.createElement('button');
 jump.textContent=time(m.t);jump.dir='ltr';jump.onclick=()=>v.currentTime=m.t;
 del.textContent=ar?'حذف':'Delete';del.onclick=()=>{marks.splice(i,1);draw()};
 item.append(jump,document.createTextNode(' '+m.note),del);list.append(item);
 });$('save').disabled=!marks.length;
}
$('file').onchange=()=>{
 let f=$('file').files[0];if(!f)return;
 if(marks.length&&!confirm(ar?'سيتم مسح التوقيتات الحالية. هل تريد المتابعة؟':'Clear current markers and continue?')){$('file').value='';return}
 if(url)URL.revokeObjectURL(url);
 marks=[];draw();$('note').value='';$('add').disabled=true;msg.textContent='';
 url=URL.createObjectURL(f);v.src=url;v.hidden=false;
};
v.onloadedmetadata=()=>{$('add').disabled=false;msg.textContent=ar?'الملف جاهز. انتقل إلى اللقطة ثم سجّل التوقيت.':'Ready. Seek to a moment and add a marker.'};
v.onerror=()=>{$('add').disabled=true;msg.textContent=ar?'تعذر تشغيل الملف. جرّب فيديو MP4 بترميز H.264.':'Unsupported file. Try an H.264 MP4.'};
$('add').onclick=()=>{marks.push({t:v.currentTime,note:$('note').value.trim()});marks.sort((a,b)=>a.t-b.t);$('note').value='';draw()};
$('save').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+marks.map(m=>time(m.t)+'  '+m.note).join('\r\n')],{type:'text/plain;charset=utf-8'}));a.download='SHARAF-clips.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
