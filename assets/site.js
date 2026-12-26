/* ontutor 공통 스크립트 */
var CHANNEL_PLUGIN_KEY = "2f66790e-95d0-4aca-9ea7-d45a8c7d643a"; // 채널톡 플러그인 키 (새 채널 생성 후 입력)
var FORM_ENDPOINT = "https://formsubmit.co/ajax/ookkoo12@naver.com";
(function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('nav.gnb');
  if(b&&n)b.addEventListener('click',function(){n.classList.toggle('open')});
  if(CHANNEL_PLUGIN_KEY){
    (function(){var w=window;if(w.ChannelIO)return;var ch=function(){ch.c(arguments)};ch.q=[];ch.c=function(a){ch.q.push(a)};w.ChannelIO=ch;function l(){if(w.ChannelIOInitialized)return;w.ChannelIOInitialized=true;var s=document.createElement('script');s.async=true;s.src='https://cdn.channel.io/plugin/ch-plugin-web.js';var x=document.getElementsByTagName('script')[0];if(x.parentNode)x.parentNode.insertBefore(s,x)}if(document.readyState==='complete')l();else{w.addEventListener('DOMContentLoaded',l);w.addEventListener('load',l)}})();
    ChannelIO('boot',{pluginKey:CHANNEL_PLUGIN_KEY,hideChannelButtonOnBoot:true,profile:{site:'ontutor.kr'}});
  }
  document.querySelectorAll('[data-chat]').forEach(function(el){el.addEventListener('click',function(e){
    if(CHANNEL_PLUGIN_KEY&&window.ChannelIO){e.preventDefault();ChannelIO('showMessenger');}else{location.href='/contact.html';}
  })});
  /* 첫 화면 선택기: 고른 값을 상담 폼으로 넘김 (개인정보 아님) */
  document.querySelectorAll('[data-picker]').forEach(function(p){
    var go=p.querySelector('[data-go]');
    p.addEventListener('change',function(){var all=true;p.querySelectorAll('[data-group]').forEach(function(g){if(!g.querySelector('input:checked'))all=false});if(go)go.classList.toggle('ready',all)});
    if(go)go.addEventListener('click',function(e){e.preventDefault();var q=[];p.querySelectorAll('[data-group]').forEach(function(g){var c=g.querySelector('input:checked');if(c)q.push(g.dataset.group+'='+encodeURIComponent(c.value))});location.href='/contact.html'+(q.length?'?'+q.join('&'):'')+'#form';});
  });
  var f=document.getElementById('consultForm');
  if(f){
    var ps=new URLSearchParams(location.search);
    [['grade','c_grade'],['topic','c_topic'],['detail','c_memo']].forEach(function(m){var v=ps.get(m[0]),el=document.getElementById(m[1]);if(!v||!el)return;if(el.tagName==='SELECT'){var ok=false;for(var i=0;i<el.options.length;i++){if(el.options[i].value===v){el.selectedIndex=i;ok=true}}if(!ok){var o=document.createElement('option');o.textContent=v;el.appendChild(o);el.value=v}}else{el.value=v;var dd=el.closest('details');if(dd)dd.open=true;}});
    if('IntersectionObserver' in window){var fo=new IntersectionObserver(function(es){document.body.classList.toggle('form-in',es[0].isIntersecting)});fo.observe(f);}
    f.addEventListener('submit',async function(e){
      e.preventDefault();
      var v=function(id){return (document.getElementById(id)||{}).value||''};
      if(v('c_phone').replace(/[^0-9]/g,'').length<10){alert('회신받을 연락처를 정확히 입력해 주세요.');return}
      if(!document.getElementById('c_agree').checked){alert('개인정보 수집·이용에 동의해 주세요.');return}
      var btn=f.querySelector('button[type=submit]'),o=btn.textContent;btn.disabled=true;btn.textContent='접수 중…';
      var payload={_subject:'[ontutor.kr] 상담 신청 · '+v('c_grade')+' '+v('c_topic'),_template:'table',_captcha:'false',사이트:'ontutor.kr',학년:v('c_grade'),관심:v('c_topic'),연락처:v('c_phone'),통화희망시간:v('c_time'),성함:v('c_name'),학교:v('c_school'),사는곳:v('c_region'),남길말:v('c_memo'),접수페이지:location.pathname,접수시각:new Date().toLocaleString('ko-KR')};
      try{var r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});if(!r.ok)throw 0;var j=await r.json().catch(function(){return {}});if(String(j.success)!=='true')throw 0;
        document.getElementById('consultOk').hidden=false;btn.textContent='접수 완료';f.reset();}
      catch(err){alert('전송에 실패했습니다. 잠시 후 다시 시도하시거나 010-2068-5776로 연락 주세요.');btn.disabled=false;btn.textContent=o;}
    });
  }
  var els=document.querySelectorAll('.reveal');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
})();
