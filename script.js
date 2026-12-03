const gallery=[...document.querySelectorAll('.photo-card')];
const box=document.getElementById('lightbox'), big=document.getElementById('lightboxImage'), cap=document.getElementById('lightboxCaption');
let current=0;
function show(i){current=(i+gallery.length)%gallery.length;const card=gallery[current];big.src=card.dataset.full;big.alt=card.querySelector('img').alt;cap.textContent=card.querySelector('span').textContent;box.classList.add('open');box.setAttribute('aria-hidden','false')}
gallery.forEach((card,i)=>card.addEventListener('click',()=>show(i)));
function close(){box.classList.remove('open');box.setAttribute('aria-hidden','true')}
document.getElementById('closeLightbox').addEventListener('click',close);
document.getElementById('prevPhoto').addEventListener('click',()=>show(current-1));
document.getElementById('nextPhoto').addEventListener('click',()=>show(current+1));
box.addEventListener('click',e=>{if(e.target===box)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)});
function heart(x=Math.random()*100){const h=document.createElement('span');h.className='heart-particle';h.textContent='♥';h.style.left=x+'%';h.style.fontSize=(14+Math.random()*22)+'px';document.getElementById('floatingHearts').appendChild(h);setTimeout(()=>h.remove(),4000)}
document.getElementById('heartButton').addEventListener('click',()=>{for(let i=0;i<18;i++)setTimeout(()=>heart(25+Math.random()*50),i*90)});
setInterval(()=>{if(Math.random()>.35)heart()},1800);
