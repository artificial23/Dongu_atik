const $=s=>document.querySelector(s)
const paths={
 sound:'M3 10H7L12 5V19L7 14H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',
 mute:'M3 10H7L12 5V19L7 14H3ZM17 10L22 15M17 15L22 10',
 read:'M3 10H7L12 5V19L7 14H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',
 book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
 mode:'M3 7H8M12 7H21M3 17H13M17 17H21M8 4V10H12V4ZM13 14V20H17V14Z',
 hint:'M9 17C9 13 5 13 5 9A7 7 0 1 1 19 9C19 13 15 13 15 17ZM10 21H14'
}
const sym=k=>svg('0 0 24 24','<path stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" d="'+paths[k]+'"/>')
const star=svg('0 0 32 32','<path fill="#ffce29" stroke="#ec9212" stroke-width="2" stroke-linejoin="round" d="M16 2L21 11L31 12L24 20L25 30L16 25L7 30L8 20L1 12L11 11Z"/>')
$('#brand').innerHTML=svg('0 0 38 38',leaf)+'Döngü Parkı'
$('#fox').innerHTML=fox
for(const k of ['hint','book','read']) $('#'+k).insertAdjacentHTML('afterbegin',sym(k))
const bins=groups.map((g,i)=>{
 const b=document.createElement('button')
 b.className='bin'
 b.style.color=colors[i]
 b.setAttribute('aria-label',(i+1)+' '+g)
 b.innerHTML=svg('0 0 180 210',`
 <ellipse cx="90" cy="183" rx="82" ry="11" fill="#26522d" opacity=".22"/>
 <path fill="#293e47" d="M30 162h23v24H30ZM127 162h23v24H127Z"/>
 <rect fill="currentColor" x="45" y="6" width="90" height="24" rx="10"/>
 <rect fill="#0004" x="53" y="13" width="74" height="14" rx="5"/>
 <path fill="currentColor" d="M12 37H168L155 168Q154 180 143 180H37Q26 180 25 168Z"/>
 <path fill="#0002" d="M12 38H168L155 168Q154 180 143 180H37Q26 180 25 168Z"/>
 <path fill="currentColor" d="M16 38H155L143 162Q142 172 132 172H38Q30 172 29 162Z"/>
 <path fill="#0001" d="M16 38H155L143 162Q142 172 132 172H38Q30 172 29 162Z"/>
 <path fill="#fff3" d="M20 50H29L39 165H32Z"/>
 <path fill="#0003" d="M12 38H168L166 56H14Z"/>
 <rect x="2" y="22" width="176" height="26" rx="8" fill="currentColor"/>
 <rect x="6" y="24" width="167" height="6" rx="3" fill="#fff5"/>
 <rect x="42" y="31" width="96" height="10" rx="5" fill="#162e39" opacity=".87"/>`)+
 '<span class="face">'+icon(i)+g+'</span><kbd style="color:#193b42">'+(i+1)+'</kbd>'
 b.onclick=()=>answer(i)
 $('#bins').append(b)
 return b
})
const modal=$('dialog'), card=$('#card'), speech=$('#speech')
let deck,pos,points,missed,wrong,locked,timer,mode,audio,muted=false,drag
function sound(){
 $('#sound').innerHTML=sym(muted?'mute':'sound')
 $('#sound').title=muted?'Sesi aç':'Sesi kapat'
 $('#sound').setAttribute('aria-label',$('#sound').title)
}
sound()
$('#sound').onclick=()=>{muted=!muted;sound();tone(550)}
function tone(hz){
 if(muted||!window.AudioContext)return
 try{
 audio ||= new AudioContext()
 const o=audio.createOscillator(),v=audio.createGain()
 o.frequency.value=hz
 v.gain.setValueAtTime(.09,audio.currentTime)
 v.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.32)
 o.connect(v).connect(audio.destination)
 o.start();o.stop(audio.currentTime+.34)
 }catch{}
}
function shuffle(a){
 for(let i=a.length-1;i>0;i--){
 const j=Math.floor(Math.random()*(i+1))
 ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
function start(n,first=false){
 clearTimeout(timer)
 modal.close()
 mode=n
 if(n===0)deck=shuffle([...missed])
 else if(first) deck=items.slice(0,5).concat(shuffle(items.slice(5)).slice(0,5))
 else deck=shuffle(groups.flatMap((_,i)=>shuffle(items.filter(t=>t[0]===i)).slice(0,n/5)))
 missed=[];pos=points=0
 $('#mode').innerHTML=sym('mode')+(n===5?'Kısa tur':n===10?'Keşif turu':n===25?'Uzman turu':'Tekrar turu')
 next()
}
function progress(){
 const flowers=Array.from({length:Math.ceil(5*pos/deck.length)},(_,i)=>use("flower",25+i*32,90-[0,26,5,38,11][i],1.18)).join("")
 $("#garden").innerHTML=svg("0 0 180 130",flowers)
 $('#score').innerHTML=star+points
 $('#score').setAttribute('aria-label',points+' puan')
 $('#count').textContent=(locked?pos:pos+1)+' / '+deck.length
 $('#dots').innerHTML=deck.map((_,i)=>'<i class="'+(i<pos?'on':(i===pos&&!locked)?'now':'')+'"></i>').join('')
 $('#dots').style.fontSize=deck.length>12?'.55em':'1em'
}
function next(){
 locked=false;wrong=false;progress()
 const t=deck[pos]
 $('#picture').innerHTML=art(t)
 $('#name').textContent=t[1]
 card.setAttribute('aria-label',t[1]+'. İpucu için seç.')
 speech.textContent='Atığı sürükle ya da kutuya tıkla!'
 $('#hint').innerHTML=sym('hint')+'İpucu al'
 bins.forEach(b=>b.classList.remove('target'))
}
function hint(){
 if(locked){advance();return}
 speech.textContent=deck[pos][4]
 bins[deck[pos][0]].classList.add('target')
}
$('#hint').onclick=hint
function answer(i){
 if(locked||modal.open||drag)return
 const [g,,, ,note]=deck[pos]
 if(g!==i){
 wrong=true;tone(200)
 speech.textContent='Bir daha dene! '+note
 return
 }
 locked=true
 if(wrong)missed.push(deck[pos])
 points+=wrong?5:10
 tone(720);setTimeout(()=>tone(960),115)
 speech.textContent='Doğru! +'+(wrong?5:10)+' • '+note
 bins[i].classList.add('target')
 $('#score').classList.remove('hit')
 void $('#score').offsetWidth
 $('#score').classList.add('hit')
 pos++;progress()
 $('#hint').textContent=pos===deck.length?'Sonuçları gör →':'Sıradaki →'
 timer=setTimeout(advance,3800)
}
function advance(){
 if(!locked||modal.open)return
 clearTimeout(timer)
 if(pos<deck.length)next()
 else results()
}
function show(html,end=false){
 $('article').innerHTML=html
 $('#close').hidden=end
 $('#close').style.display=end?'none':'flex'
 modal.oncancel=e=>{if(end)e.preventDefault()}
 modal.showModal()
}
function results(){
 show('<h2>Tur tamamlandı!</h2><p>İlk denemede <b>'+deck.length+' atıktan '+(deck.length-missed.length)+' tanesini</b> doğru ayırdın. Toplam puanın <b>'+points+'</b>.</p>'+
 (missed.length?'<b>Birlikte hatırlayalım</b>'+missed.map(t=>'<small>'+t[1]+' → '+groups[t[0]]+'</small>').join('')+'<button id="retry">Bu atıkları tekrar çalış</button>':'<p>Hepsi doğru! Parkın ayrıştırma ustası sensin.</p>')+
 '<button id="again">Yeni tur</button><button id="change">Tur seç</button>',true)
 if(missed.length)$('#retry').onclick=()=>start(0)
 $('#again').onclick=()=>start(mode||10)
 $('#change').onclick=()=>choose(true)
}
function choose(end=false){
 show('<h2>Tur seç</h2><p>Her turda parkta beş çiçek yetiştir. Süre sınırı yok. Yeni tur seçtiğinde puanın sıfırlanır.</p>'+
 [5,10,25].map((n,i)=>'<button data-n="'+n+'">'+['Kısa tur','Keşif turu','Uzman turu'][i]+' · '+n+' atık</button>').join(''),end)
 document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>start(+b.dataset.n))
}
$('#mode').onclick=()=>choose()
$('#help').onclick=()=>show('<h2>Nasıl oynanır?</h2><p>Kartı uygun kutuya sürükle, kutuya tıkla veya 1–5 tuşlarını kullan.</p><p>İlk denemede doğru cevap 10 puan, hatanı düzelttiğinde 5 puan kazanırsın. İpucu ücretsiz! İlerledikçe parkta çiçekler açar!</p><p>H ile ipucu al, S ile kartı dinle. Doğru yanıttan sonra bekle veya Enter ile ilerle.</p><p>Sol alttan tur seçebilirsin. Sağdaki rehberde her kutunun örnekleri var.</p><button id="ok">Anladım</button>')
$('article').onclick=e=>{if(e.target.id==='ok')modal.close()}
$('#book').onclick=()=>show('<h2>Atık rehberi</h2>'+groups.map((g,i)=>'<p><b>'+(i+1)+' · '+g+'</b><br>'+items.filter(t=>t[0]===i).map(t=>t[1]).join(', ')+'</p>').join('')+'<small>Oyunda ambalajlar boş ve temizdir. Gerçek hayatta kutu etiketlerine ve belediyenin kurallarına uy. Pil ve elektronikler ayrı toplanır.</small>')
$('#close').onclick=()=>modal.close()
modal.onclose=()=>{if(locked&&pos<=deck.length&&!modal.open){clearTimeout(timer);timer=setTimeout(advance,3800)}}
$('#read').onclick=()=>{
 const fallback=()=>show('<h2>Sesli okuma</h2><p>Türkçe ses kullanılamıyor. Cihazının dil ayarlarından Türkçe konuşma sesi ekleyebilirsin.</p>')
 if(!window.speechSynthesis)return fallback()
 speechSynthesis.cancel()
 const voices=speechSynthesis.getVoices()
 const local=voices.find(v=>v.localService&&v.lang.toLowerCase().startsWith("tr"))
 if(voices.length&&!local)return fallback()
 const u=new SpeechSynthesisUtterance($('#name').textContent+'. '+speech.textContent)
 if(local)u.voice=local
 u.lang="tr-TR";u.rate=.9
 u.onerror=e=>{if(!modal.open&&!['canceled','interrupted'].includes(e.error))fallback()}
 speechSynthesis.speak(u)
}
document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||modal.open||drag)return
 if(/^[1-5]$/.test(e.key))answer(+e.key-1)
 if(e.key.toLowerCase()==='h')hint()
 if(e.key.toLowerCase()==='s')$('#read').click()
 if(e.key==='Enter'&&locked&&(!e.target.closest('button')||bins.includes(e.target)||e.target===card)){e.preventDefault();advance()}
})
card.onpointerdown=e=>{
 if(locked||e.button!==0||drag)return
 drag={x:e.clientX,y:e.clientY,id:e.pointerId}
 card.setPointerCapture(e.pointerId)
}
const under=e=>bins.find(b=>{
 const r=b.getBoundingClientRect()
 return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
})
card.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 card.style.transform='translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px) scale(.65)'
 card.style.transition='none'
 bins.forEach(b=>b.classList.toggle('target',b===under(e)))
}
card.onpointerup=card.onpointercancel=e=>{
 if(drag?.id!==e.pointerId)return
 const tap=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6
 drag=null
 card.style.cssText=''
 bins.forEach(b=>b.classList.remove('target'))
 if(e.type==='pointercancel')return
 if(tap)hint()
 else if(under(e))answer(bins.indexOf(under(e)))
}
card.onclick=e=>{if(e.detail===0)hint()}
start(10,true)
