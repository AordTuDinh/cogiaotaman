const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const root=document.documentElement;
function theme(dark){root.classList.toggle('dark',dark);$('#night').setAttribute('aria-pressed',dark)}
function font(big){root.style.setProperty('--reading',big?'20px':'');$('#size').setAttribute('aria-pressed',big)}
try{theme(localStorage.wikiDark==='true');font(localStorage.wikiBig==='true')}catch{}
$('#night').onclick=()=>{theme(!root.classList.contains('dark'));try{localStorage.wikiDark=root.classList.contains('dark')}catch{}};
$('#size').onclick=()=>{font(!root.style.getPropertyValue('--reading'));try{localStorage.wikiBig=!!root.style.getPropertyValue('--reading')}catch{}};
$('#share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#share span').textContent='Đã sao chép';setTimeout(()=>$('#share span').textContent='Chia sẻ',1800)}catch{prompt('Sao chép đường dẫn',location.href)}};
const sections=all('article section'),links=all('nav a');
function update(){let n=sections.filter(s=>s.getBoundingClientRect().top<100).length;if(scrollY+innerHeight>=document.body.scrollHeight-2)n=sections.length;links.forEach((a,i)=>a.classList.toggle('active',i===n))}
addEventListener('scroll',update,{passive:true});update();
const input=$('input'),list=$('#matches'),clean=t=>t.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d');
input.oninput=()=>{const q=clean(input.value.trim());list.replaceChildren();list.hidden=!q;if(!q)return;
 [$('.intro'),...sections].forEach((s,i)=>{if(clean(s.textContent+' '+links[i].textContent).includes(q))list.append(links[i].cloneNode(true))});if(!list.children.length)list.textContent='Không tìm thấy mục phù hợp.'};
$('form').onsubmit=e=>{e.preventDefault();list.querySelector('a')?.click()};
input.onfocus=input.oninput;
document.addEventListener('click',e=>{if(e.target!==input)list.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){list.hidden=true;input.blur()}if(e.key==='/'&&e.target!==input){e.preventDefault();input.focus()}});
const puzzles=[["Y","B","Á","A","M","Y"],["À","H","C","Ô"],["G","B","Ả","N","Đ","E","N"],["I","H","Ọ","C","S","N","H"]],solutions=["MÁY BAY","CÔ HÀ","BẢNG ĐEN","HỌC SINH"];
let current=0;
function draw(){$('#letters').replaceChildren(...puzzles[current].map(l=>{const span=document.createElement('span');span.textContent=l;return span}));$('#answer').textContent='';$('#reveal').textContent='Xem đáp án'}
$('#reveal').onclick=()=>{const show=!$('#answer').textContent;$('#answer').textContent=show?solutions[current]:'';$('#reveal').textContent=show?'Ẩn đáp án':'Xem đáp án'};
$('#next').onclick=()=>{current=(current+1)%solutions.length;draw()};draw();
const modal=$('dialog');
all('figure button').forEach(btn=>btn.onclick=()=>{const img=btn.querySelector('img');$('dialog img').src=img.src;$('dialog img').alt=img.alt;$('dialog p').textContent=img.alt;modal.showModal()});
modal.onclick=e=>{if(e.target===modal||e.target.tagName==='BUTTON')modal.close()};
