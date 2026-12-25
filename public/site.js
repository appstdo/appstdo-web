/* 앱공방 첫 화면. 한국어(/)와 영어(/en/)가 함께 써요 */
(function(){
var root=document.documentElement,$=function(s){return document.querySelector(s)},names=$('#names'),caps=$('#caps'),screenEl=$('#screen'),meta=$('meta[name=theme-color]'),
 calm=matchMedia('(prefers-reduced-motion:reduce)'),cur=0,
 T=document.documentElement.lang==='en'?
  {dir:'/phone/en/',go:function(t){return 'Visit '+t},alt:function(t,u){return u?'Visit '+t+', screenshot':t+', screenshot'},list:'Choose a game or an app',before:'',after:' automatic changes',stop:'Pause',play:'Resume'}:
  {dir:'/phone/ko/',go:function(t){return t+' 보러 가기'},alt:function(t,u){return u?t+' 보러 가기, 화면 사진':t+' 화면 사진'},list:'게임과 앱 고르기',before:'자동으로 넘기기 ',after:'',stop:'멈추기',play:'이어 보기'},
 arrow='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}

/* 이름 한 줄(<a>)에서 탭, 설명, 휴대폰 화면을 만들어요 */
var items=[].map.call(names.querySelectorAll('.tab'),function(a,nth){
 var k=a.id,t=a.textContent,url=a.getAttribute('href'),d=a.dataset,label=a.closest('.group').firstElementChild,
  tab=el('button','tab'),cap=el('div','cap'),desc=el('p','desc',d.d),panel=el('div','panel');
 tab.type='button';tab.dataset.t=t;tab.id='t-'+k;tab.append(el('span','',t),el('i','bar'));
 label.id='g-'+a.closest('.group').id;
 tab.setAttribute('role','tab');tab.setAttribute('aria-label',t);tab.setAttribute('aria-controls','c-'+k);tab.setAttribute('aria-describedby',label.id);
 cap.id='c-'+k;cap.setAttribute('role','tabpanel');cap.setAttribute('aria-labelledby',tab.id);
 if(d.s)desc.append(' ',el('span','status',d.s));
 cap.append(desc);
 if(url){var go=el('a','go',d.go||T.go(t));go.href=url;go.dataset.app=k;go.insertAdjacentHTML('beforeend',arrow);cap.append(go)} /* 아직 갈 곳이 없으면 소개만 보여요 */
 var link=el(url?'a':'span'),img=el('img');if(url){link.href=url;link.dataset.app=k}img.fetchPriority=!nth||'#'+k===location.hash?'high':'low';img.src=T.dir+k+'.webp';img.width=780;img.height=1696;img.alt=T.alt(t,url);link.append(img);panel.append(link);
 a.replaceWith(tab);caps.append(cap);screenEl.append(panel);
 var c=d.c,l=[1,3,5].reduce(function(s,p,i){return s+parseInt(c.substr(p,2),16)*[.3,.59,.11][i]},0);
 return{k:k,c:c,dark:l<110,tab:tab,bar:tab.lastChild,cap:cap,panel:panel};
});
names.setAttribute('role','tablist');names.setAttribute('aria-label',T.list);
names.querySelectorAll('.group,.flow').forEach(function(g){g.setAttribute('role','presentation')});
names.querySelectorAll('.label').forEach(function(g){g.setAttribute('aria-hidden','true')});
root.classList.add('js');

/* 이름을 자리에 들어가는 가장 큰 크기로 맞춰요. 몇 개든 같은 규칙이고, 가장 작은 크기로도 넘치면 페이지가 길어져요.
   남는 높이는 줄 사이보다 묶음 사이와 설명 위에 먼저 줘서, 묶음은 묶음대로 설명은 설명대로 읽혀요 */
var stage=$('.stage'),right=$('.right'),flow=$('.flow');
function fit(){
 var set=function(n,air,gap){names.style.setProperty('--n',n+'px');names.style.setProperty('--air',air+'px');names.style.setProperty('--gap',gap+'px')},
  inner=function(){return names.lastElementChild.getBoundingClientRect().bottom-names.firstElementChild.getBoundingClientRect().top},
  tall=function(n){return items.some(function(i){return i.tab.offsetHeight>n*1.6})},
  column=getComputedStyle(flow).display==='flex',tail=column?0:.3,n,room,most,least,space,wide;
 stage.style.removeProperty('--pw');set(1,0,0);
 if(column){ /* 이름이 작아지면 휴대폰이 커져요. 둘의 높이가 맞는 크기를 골라요 */
  most=right.offsetWidth;space=stage.clientWidth-parseFloat(getComputedStyle(stage).columnGap);least=Math.min(most,space*.44);
  stage.style.setProperty('--pw','0px');set(32,0,0);
  wide=Math.max.apply(0,items.map(function(i){return i.tab.getBoundingClientRect().width}))/32;
 }else room=names.clientHeight-parseFloat(getComputedStyle(names).paddingTop);
 for(n=190;;n--){
  set(n,0,0);
  if(column){var pw=Math.max(least,Math.min(most,space-Math.ceil(wide*n)-1));stage.style.setProperty('--pw',pw+'px');room=pw/.4772}
  if(n<20||!tall(n)&&(n<=(innerWidth<600?32:44)||inner()+n*(tail+.1)<=room))break; /* 가장 작은 크기보다 더 줄이는 건 이름이 두 줄로 잘릴 때뿐이에요 */
 }
 var rows={};items.forEach(function(i){rows[i.tab.offsetTop]=1});
 var groups=names.children.length-1,gaps=Object.keys(rows).length-1-groups,left=Math.max(0,room-inner()-n*tail),
  air=Math.min(n*.14,left/(gaps+groups*3||1)),rest=left-air*gaps;
 set(n,air,Math.min(n*.7,rest/((column?0:1)+groups||1)));
}
function pour(color,ms){ /* 고른 것의 색이 휴대폰에서 흘러나와 페이지를 채워요 */
 var r=screenEl.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,
  R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)),w=el('div','wash');
 w.style.background=color;document.body.appendChild(w);
 var a=w.animate([{clipPath:'circle('+r.width*.3+'px at '+x+'px '+y+'px)'},{clipPath:'circle('+R+'px at '+x+'px '+y+'px)'}],{duration:ms,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'});
 function done(){if(!w.isConnected)return;
  while(w.previousElementSibling&&w.previousElementSibling.className==='wash')w.previousElementSibling.remove();
  root.style.setProperty('--page',color);w.remove()}
 a.onfinish=done;setTimeout(done,900);
}
function show(i,move,focus){
 var it=items[i],old=cur,go=move&&!calm.matches&&i!==old;
 items.forEach(function(o,j){var on=j===i,p=o.panel;
  o.tab.setAttribute('aria-selected',on);o.tab.tabIndex=on?0:-1;
  o.cap.classList.toggle('on',on);o.cap.classList.toggle('in',on&&go);
  p.classList.toggle('move',go&&(on||j===old));
  if(go&&on){p.className='panel '+(i>old?'down':'up');p.offsetHeight;p.classList.add('move')}
  p.classList.toggle('on',on);p.classList.toggle('up',j<i);p.classList.toggle('down',j>i);p.inert=!on});
 root.classList.toggle('flip',go&&it.dark!==items[old].dark);
 cur=i;root.classList.toggle('dark',it.dark);root.style.setProperty('--c',it.c);meta.content=it.c;
 if(go)pour(it.c,it.dark!==items[old].dark?440:620);else root.style.setProperty('--page',it.c);
 if(focus){it.tab.focus({preventScroll:true});it.tab.scrollIntoView({block:'nearest'})}
}
/* 위아래 화살표는 눈에 보이는 윗줄, 아랫줄에서 가장 가까운 이름으로 가요 */
function line(i,dir){
 var a=items[i].tab.getBoundingClientRect(),best=-1,score=1e9;
 items.forEach(function(o,j){var b=o.tab.getBoundingClientRect(),dy=(b.top-a.top)*dir;if(dy<4)return;
  var s=dy*10+Math.abs(b.left+b.width/2-a.left-a.width/2);if(s<score){score=s;best=j}});
 return best<0?i+dir:best;
}
var lang=$('.lang'),other=lang.getAttribute('href');
function pick(i,focus){ /* 직접 고르면 저절로 넘기기는 끝나고, 다른 언어로 가도 고른 것이 그대로 나와요 */
 stop();show(i,true,focus);lang.href=other+'#'+items[i].k}
items.forEach(function(o,i){
 o.tab.addEventListener('click',function(){pick(i)});
 o.tab.addEventListener('keydown',function(e){var n=items.length,k={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:n-1}[e.key];
  if(e.key==='ArrowDown')k=line(i,1);if(e.key==='ArrowUp')k=line(i,-1);
  if(k===undefined||e.altKey||e.metaKey||e.ctrlKey)return;e.preventDefault();pick((k+n)%n,true)});
});
function fromHash(){return items.findIndex(function(o){return '#'+o.k===location.hash})}
var asked=fromHash();show(Math.max(0,asked),false);if(asked>=0)lang.href=other+location.hash;
addEventListener('hashchange',function(){var h=fromHash();if(h>=0)pick(h)});

/* 저절로 넘기기: 5초마다 다음 이름으로 한 바퀴 돌고, 처음 이름으로 돌아와 끝나요.
   밑줄이 차는 애니메이션 하나가 시계를 겸해서, 멈추면 밑줄도 함께 멈추고 밀린 시간이 한꺼번에 흐르지 않아요 */
var btn=el('button','hold'),clock=null,turn=0,held=false,over=false,seen=true,quit=asked>=0,away=0;
btn.type='button';btn.hidden=true;
[[T.stop,'M1.5 1h3v10h-3zM7.5 1h3v10h-3z'],[T.play,'M2 .8 11 6l-9 5.2z']].forEach(function(t){
 var b=el('b');b.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="'+t[1]+'"/></svg>';b.append(el('span','sr',T.before),t[0],el('span','sr',T.after));btn.append(b)});
$('h1').after(btn);
function label(){btn.classList.toggle('held',held)}
function sync(){ /* 마우스나 키보드로 보고 있을 때, 무대가 화면 밖일 때, 탭이 가려졌을 때는 자리를 지키며 기다려요 */
 if(!clock||clock.playState==='finished')return;
 var f=document.activeElement,busy=f&&stage.contains(f)&&f.matches(':focus-visible')&&!(f===btn&&btn.went);
 if(held||over||busy||!seen||document.hidden)clock.pause();else if(clock.playState!=='running')clock.play();
}
function run(){
 clock=items[cur].bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:5000,fill:'both'});
 clock.onfinish=function(){clock.cancel();clock=null;turn++;show(turn%items.length,true);if(turn<items.length)run();else end()};
 sync();
}
function end(){ /* 한 바퀴를 다 돌았어요. 단추에 키보드가 있으면 떠날 때까지 두고, 누르면 다시 돌아요 */
 turn=0;if(document.activeElement===btn){held=true;label()}else btn.hidden=true}
function stop(){if(clock){clock.cancel();clock=null}turn=0;quit=btn.hidden=true}
function start(){if(quit||calm.matches||!items[1])return;btn.hidden=false;run()}
btn.addEventListener('click',function(){held=!held;btn.went=!held;label();if(clock)sync();else run()});
btn.addEventListener('blur',function(){if(document.hasFocus()){btn.went=false;if(!clock)btn.hidden=true}});
document.addEventListener('focusin',sync);document.addEventListener('focusout',sync);document.addEventListener('visibilitychange',sync);
function hover(on){ /* 이름에서 링크로 건너가는 잠깐 사이에는 넘어가지 않게, 떠난 뒤 조금 더 기다려요 */
 clearTimeout(away);if(on){over=true;sync()}else if(over)away=setTimeout(function(){over=false;sync()},700)}
document.addEventListener('pointermove',function(e){if(clock&&e.pointerType==='mouse')hover(!!e.target.closest('.tab,.phone,.cap'))});
root.addEventListener('pointerleave',function(){hover(false)});
stage.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'&&!btn.contains(e.target))stop()});
stage.addEventListener('click',function(e){if(e.target.closest('.phone,.cap'))stop()});
names.addEventListener('keydown',function(e){if(!/^(Tab|Shift|Control|Alt|Meta)$/.test(e.key))stop()});
calm.addEventListener('change',function(){if(calm.matches)stop()});
new IntersectionObserver(function(l){var e=l[l.length-1];
 seen=e.intersectionRect.height>=Math.min(e.boundingClientRect.height,innerHeight)*.5;sync()},{threshold:[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1]}).observe(stage);
if(document.readyState==='complete')start();else addEventListener('load',start);

/* 휴대폰은 스크롤할 때 주소창이 접히고 펴지면서 높이가 계속 바뀌어요. 그때 다시 재면 스크롤이 끊겨서, 폭이 바뀔 때만(화면 돌리기) 다시 맞춰요 */
var W=innerWidth,touch=matchMedia('(pointer:coarse)'),frame=0;
addEventListener('resize',function(){
 if(touch.matches&&innerWidth===W)return;
 W=innerWidth;cancelAnimationFrame(frame);frame=requestAnimationFrame(fit)});
fit();if(document.fonts)document.fonts.ready.then(fit);
requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.add('ready')})});
})();
