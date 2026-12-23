const nav=document.querySelector('nav'),btn=document.getElementById('menu');
btn.onclick=()=>btn.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded',false)};
document.getElementById('y').textContent=new Date().getFullYear();
const pop=document.getElementById('pop');
document.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>{if(x.dataset.q)pop.querySelector('[name=Product]').value=x.dataset.q.replace('&amp;','&');pop.showModal()});
pop.querySelector('.x').onclick=()=>pop.close();
document.querySelectorAll('.quote').forEach(f=>f.onsubmit=e=>{e.preventDefault();const t='Hello Mehika Herbals\n'+[...new FormData(f)].map(([k,v])=>k+': '+v).join('\n');location.href='https://wa.me/919057556007?text='+encodeURIComponent(t)});
document.documentElement.classList.add('js');
const s=document.querySelectorAll('.slide');let k=0;
if(s.length)setInterval(()=>{s[k].classList.remove('on');k=(k+1)%s.length;s[k].classList.add('on')},5000);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.classList.add('in');
if(t.dataset.n){let v=0;const i=setInterval(()=>{t.textContent=++v;if(v>=t.dataset.n)clearInterval(i)},80)}}));
document.querySelectorAll('.rv,[data-n]').forEach(e=>io.observe(e));
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelector('.tabs .on').classList.remove('on');b.classList.add('on');
document.querySelectorAll('.card').forEach(c=>c.hidden=!c.dataset.c.includes(b.dataset.f))});
const bar=document.body.appendChild(document.createElement('div'));bar.className='bar';
addEventListener('scroll',()=>{bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)})`;
document.querySelector('header').classList.toggle('small',scrollY>40)},{passive:true});
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!calm){if(document.getElementById('home'))for(let n=0;n<10;n++){const l=document.createElement('span');l.className='leaf';l.style.left=n*10+3+'%';l.style.animationDelay=-n*2.3+'s';document.getElementById('home').appendChild(l)}
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.card').forEach(c=>{
c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`};
c.onmouseleave=()=>c.style.transform=''})}
