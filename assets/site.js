/* ontutor 공통 스크립트 */
const CHANNEL_PLUGIN_KEY = ""; // 채널톡 플러그인 키 (새 채널 생성 후 입력)
const FORM_ENDPOINT = "https://formsubmit.co/ajax/ookkoo12@naver.com";
(function(){
  const b=document.querySelector('.menu-btn'),n=document.querySelector('nav.gnb');
  if(b&&n)b.addEventListener('click',()=>n.classList.toggle('open'));
  if(CHANNEL_PLUGIN_KEY){
    (function(){var w=window;if(w.ChannelIO)return;var ch=function(){ch.c(arguments)};ch.q=[];ch.c=function(a){ch.q.push(a)};w.ChannelIO=ch;function l(){if(w.ChannelIOInitialized)return;w.ChannelIOInitialized=true;var s=document.createElement('script');s.type='text/javascript';s.async=true;s.src='https://cdn.channel.io/plugin/ch-plugin-web.js';var x=document.getElementsByTagName('script')[0];if(x.parentNode)x.parentNode.insertBefore(s,x)}if(document.readyState==='complete')l();else{w.addEventListener('DOMContentLoaded',l);w.addEventListener('load',l)}})();
    ChannelIO('boot',{pluginKey:CHANNEL_PLUGIN_KEY,hideChannelButtonOnBoot:true,profile:{site:'ontutor.kr'}});
  }
  document.querySelectorAll('[data-chat]').forEach(el=>el.addEventListener('click',e=>{
    if(CHANNEL_PLUGIN_KEY&&window.ChannelIO){e.preventDefault();ChannelIO('showMessenger');}
    else{location.href='/contact.html';}
  }));
  const f=document.getElementById('consultForm');
  if(f)f.addEventListener('submit',async e=>{
    e.preventDefault();
    const v=id=>(document.getElementById(id)||{}).value||'';
    if(!v('c_name').trim()){alert('성함을 입력해 주세요.');return}
    if(v('c_phone').replace(/[^0-9]/g,'').length<10){alert('연락처를 정확히 입력해 주세요.');return}
    if(!document.getElementById('c_agree').checked){alert('개인정보 수집·이용에 동의해 주세요.');return}
    const btn=f.querySelector('button[type=submit]'),o=btn.textContent;btn.disabled=true;btn.textContent='접수 중…';
    const payload={_subject:'[ontutor.kr] 상담 신청 · '+v('c_name'),_template:'table',_captcha:'false',사이트:'ontutor.kr',성함:v('c_name'),연락처:v('c_phone'),학년:v('c_grade'),관심:v('c_topic'),남길말:v('c_memo'),접수페이지:location.pathname,접수시각:new Date().toLocaleString('ko-KR')};
    try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});if(!r.ok)throw 0;const j=await r.json().catch(()=>({}));if(String(j.success)!=='true')throw 0;
      document.getElementById('consultOk').hidden=false;btn.textContent='접수 완료';f.reset();}
    catch(err){alert('전송에 실패했습니다. 잠시 후 다시 시도하시거나 010-2068-5776로 연락 주세요.');btn.disabled=false;btn.textContent=o;}
  });
})();
