
'use strict';
(()=>{
const intro=document.querySelector('#intro');
const enter=document.querySelector('#enter-world');
const atmosphere=document.querySelector('.scene-atmosphere');
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let launching=false;
const initial=location.hash.slice(1);
const supported=['home','card','wish','memories','reasons','surprise'];
function paint(){
 const id=location.hash.slice(1);
 document.body.dataset.scene=supported.includes(id)?id:'home';
 atmosphere.replaceChildren();
 if(reduced())return;
 const colors={card:'#ffc5d7',wish:'#ffd49c',memories:'#ffd6c8',reasons:'#ff6284',surprise:'#ffc07f',home:'#ff7996'};
 const amount=matchMedia('(max-width: 700px)').matches?12:24;
 const fragment=document.createDocumentFragment();
 for(let i=0;i<amount;i++){
  const dot=document.createElement('i');dot.className='scene-mote';
  dot.style.setProperty('--x',(i*47.71%100)+'%');
  dot.style.setProperty('--y',(i*29.87%100)+'%');
  dot.style.setProperty('--size',(2+i%3*2)+'px');
  dot.style.setProperty('--duration',(4+i%5)+'s');
  dot.style.setProperty('--delay',(-i*.47)+'s');
  dot.style.setProperty('--mote',colors[document.body.dataset.scene]||colors.home);
  fragment.append(dot);
 }
 atmosphere.append(fragment);
}
window.addEventListener('hashchange',paint);
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
if(motionPreference.addEventListener)motionPreference.addEventListener('change',paint);
paint();
for(let i=0;i<26;i++){
 const spark=document.createElement('i');spark.className='intro-pixel';
 spark.style.setProperty('--left',(i*41.13%100)+'%');
 spark.style.setProperty('--top',(i*29.31%100)+'%');
 spark.style.setProperty('--speed',(2+i%5)+'s');
 spark.style.setProperty('--delay',(-i*.41)+'s');
 intro.append(spark);
}
function dismiss(){
 intro.hidden=true;intro.classList.remove('launching','exit');
 document.body.classList.remove('intro-active');
 if(!location.hash)location.hash='home';
 if(launching)document.querySelector('#home .menu a')?.focus({preventScroll:true});
}
function start(){
 if(launching)return;launching=true;
 try{sessionStorage.setItem('celine-intro-seen','yes')}catch{}
 enter.disabled=true;enter.textContent='✦ LEVEL 30 UNLOCKED ✦';
 intro.classList.add('launching');
 document.querySelector('#intro-story').textContent='A new chapter begins. This one is yours, Celine.';
 if(reduced()){dismiss();return}
 setTimeout(()=>{intro.classList.add('exit');setTimeout(dismiss,720)},1450);
}
enter.addEventListener('click',start);
const seen=(()=>{try{return sessionStorage.getItem('celine-intro-seen')==='yes'}catch{return false}})();
if(seen||(initial&&initial!=='home'))dismiss();
else enter.focus({preventScroll:true});
})();
