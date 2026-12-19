const $=s=>document.querySelector(s)
const gallery=[
 ['ui0','Розклад і заміни','Переглядай уроки своєї групи, кабінети й заміни. На головному екрані під час занять видно поточний і наступний урок, а після останнього — плани на завтра.'],
 ['ui3','Домашка й контрольні','Вибери дату або тиждень. Переглядай фото завдань, позначай виконане та перевіряй дати контрольних. На канікулах шукай завдання з відповідною міткою.'],
 ['ui1','Пропущені уроки','Натисни «Я пропустив школу», вкажи період і переглянь завдання за цей час. Якщо бачиш неточність, відкрий ⋯ → «Повідомити про помилку».'],
 ['ui2','Рюкзак на завтра','Відмічай речі за предметами. Додай власні постійні речі, наприклад воду чи перепустку, щоб вони щоразу з’являлися в списку.']]
const game=[
 ['br5','Гра дня й рейтинг','Заверши щоденний раунд і отримай 10 балів за кожну правильну відповідь. У рейтингу класу вибирай окремий предмет або всі разом. Порівнюй класи у школі та по Україні.'],
 ['br9','Дуель з однокласником','Натисни «Дуелі та битви», а потім «+» біля імені. У вас три спільні питання й 24 години на гру.'],
 ['br10','Особисті досягнення','Заверши перше тренування, виграй дуель або зіграй кілька днів поспіль. У «Моїх досягненнях» видно прогрес до наступної нагороди.']]
$('#gallery').innerHTML=gallery.map(([src,title,desc])=>`<article><button data-photo="${src}"><img loading="lazy" src="${src}.png" alt="${title}"><b>↗</b></button><h3>${title}</h3>${desc}</article>`).join('')
$('#game').innerHTML=game.map(([src,title,desc])=>`<button data-photo="${src}"><strong>${title} ↗</strong>${desc}</button>`).join('')
const dialog=$('dialog'),video=$('video'),img=$('dialog img')
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-photo],#play')
 if(b){const src=b.dataset.photo;img.hidden=!src;video.hidden=!!src
 if(src){img.src=src+'.png';img.alt=b.querySelector('img')?.alt||b.innerText}
 dialog.showModal();if(!src)video.play()}
 if(e.target===dialog||e.target.id==='close')dialog.close()
 const open=e.target.id==='menu'&&!$('#nav').classList.contains('open')
 $('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)
})
dialog.onclose=()=>video.pause()
const faq=[...game.map(([,q,a])=>({q:'Brain Ring · '+q,a})),{q:'Як підготуватися до контрольної?',a:$('#brain p').textContent+' Тренування не додають балів до рейтингу.'},{q:'Як додати власні питання в Brain Ring?',a:'Власник класу відкриває «Керування класом» → Brain Ring → «Банк питань». Додай питання вручну або завантаж Excel за шаблоном. У «Моїх питаннях» їх можна редагувати й видаляти. Познач нові теми як вивчені.'},{q:'Як увійти у вебверсію?',a:$('#web p').textContent},...window.classbotFaq]
let all=false
function show(){
 const q=$('#search').value.trim().toLowerCase(),list=faq.filter(x=>(x.q+' '+x.a).toLowerCase().includes(q))
 $('#results').replaceChildren()
 for(const x of list.slice(0,q||all?list.length:6)){
 const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p')
 s.textContent=x.q;p.textContent=x.a;d.append(s,p);$('#results').append(d)}
 if(!list.length)$('#results').textContent='Спробуй інше слово або напиши нам у Telegram.'
 $('#more').hidden=!!q;$('#more').textContent=all?'Згорнути ↑':'Усі питання ('+faq.length+') ↓'
}
$('#more').onclick=()=>{all=!all;show();if(!all)location.hash='faq'}
$('#search').oninput=show;show()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:620,easing:'ease-out'});io.unobserve(e.target)}}))
 document.querySelectorAll('article,h2,.pod,#game button').forEach(e=>io.observe(e))
}
