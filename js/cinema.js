'use strict';
(()=>{
const land=document.querySelector('.landscape');
land.innerHTML='<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges"><path fill="#371523" d="M241 10h24v4h8v8h4v24h-4v8h-8v4h-24v-4h-8v-8h-4V22h4v-8h8z"/><path fill="#1d101d" d="M0 116h12v-7h12v-7h12v-9h12v-9h12v8h12v12h12v8h16v12h20v56H0zM320 110h-12v-8h-12v-9h-12v-8h-12v9h-12v8h-12v8h-12v12h-20v58h104z"/><path fill="#250e1b" d="M0 144h12v-20h7v-8h7v8h7v20h10v-29h8v-9h8v9h8v29h8v-13h8v13h20v36H0zM320 141h-14v-29h-7v-8h-8v8h-7v29h-10v-18h-8v-8h-8v8h-8v18h-23v39h93z"/><path fill="#170b14" d="M0 159h44v-5h30v5h30v5h40v-3h32v4h35v-6h40v-4h35v4h34v21H0z"/><path fill="#bc5267" opacity=".45" d="M17 134h3v5h-3zM53 121h3v6h-3zM296 119h3v6h-3zM262 130h3v5h-3z"/></svg>';
const petals=document.querySelector('.petals');for(let i=0;i<16;i++){const p=document.createElement('i');p.className='petal';p.style.left=(i*37.7%100)+'%';p.style.setProperty('--duration',(12+i%7)+'s');p.style.setProperty('--delay',(-i*1.9)+'s');petals.append(p)}
const toast=document.querySelector('#achievement'),title=document.querySelector('#achievement-title');let timer;const earned=new Set();
function award(key,msg){if(earned.has(key))return;earned.add(key);clearTimeout(timer);title.textContent=msg;toast.hidden=false;toast.style.animation='none';void toast.offsetWidth;toast.style.animation='';timer=setTimeout(()=>toast.hidden=true,4200)}
document.querySelector('#wish-button').addEventListener('click',()=>{if(document.querySelector('#wish-button').dataset.made==='yes')award('wish','A wish for chapter 30')});
document.querySelector('#surprise-button').addEventListener('click',()=>award('gift','Mystery treasure discovered'));
document.querySelectorAll('[data-secret]').forEach(b=>b.addEventListener('click',()=>{if(document.querySelectorAll('.secret-star.found').length===3)award('stars','Midnight star collector')}));
const letter=document.querySelector('.letter');new MutationObserver(()=>{if(!letter.hidden)award('letter','A letter from the heart')}).observe(letter,{attributes:true,attributeFilter:['hidden']});
const result=document.querySelector('#game-result');new MutationObserver(()=>{if(result.textContent.includes('Level 30 complete'))award('game','Heart collector champion')}).observe(result,{childList:true,characterData:true,subtree:true});
})();
