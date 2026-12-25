/* 방문 통계(Google Analytics). appstdo.com에서만 켜지고 광고 기능은 꺼 둬요. 쓰는 정보가 바뀌면 /privacy/와 /en/privacy/도 고쳐요 */
(function(){
if(location.hostname!=='appstdo.com')return;
var id='G-DBMBH5S0V7',s=document.createElement('script'),lang=document.documentElement.lang;
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('js',new Date());gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s);
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 if(a.dataset.app||a.classList.contains('tab'))gtag('event','select_app',{app_id:a.dataset.app||a.id,page_lang:lang});
 else if(a.hostname==='apps.apple.com')gtag('event','open_store',{store:'app_store',page_lang:lang});
 else if(a.hostname==='play.google.com')gtag('event','open_store',{store:'google_play',page_lang:lang});
 else if(a.protocol==='mailto:')gtag('event','contact_click',{page_lang:lang});
});
})();
