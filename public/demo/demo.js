/* Rantau Tech demo helper: butang WhatsApp dalam website demo buka popup, bukan nombor sebenar */
(function(){
  var RT='60176567217';
  var css='.rtd-bar{position:sticky;top:0;z-index:999;background:#0D1B2A;color:#fff;font:500 13px/1.4 Inter,system-ui,sans-serif;text-align:center;padding:8px 14px}.rtd-bar a{color:#F5A524;font-weight:700}'+
  '.rtd-m{position:fixed;inset:0;z-index:1000;background:rgba(5,12,20,.72);display:none;align-items:center;justify-content:center;padding:18px}.rtd-m.on{display:flex}'+
  '.rtd-c{background:#fff;color:#0D1B2A;border-radius:18px;max-width:380px;width:100%;padding:22px;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.4)}'+
  '.rtd-c h4{margin:0 0 6px;font-size:18px}.rtd-c pre{white-space:pre-wrap;background:#E7FBEF;border-radius:12px;padding:12px;font:14px/1.45 Inter,system-ui,sans-serif;margin:12px 0;max-height:40vh;overflow:auto}'+
  '.rtd-c .b{display:flex;gap:8px;margin-top:14px}.rtd-c .b a,.rtd-c .b button{flex:1;min-height:46px;border-radius:12px;border:0;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;text-align:center;text-decoration:none}'+
  '.rtd-c .b a{background:#F5A524;color:#1a1205}.rtd-c .b button{background:#eef2f6;color:#0D1B2A}.rtd-c small{color:#5b6b7c}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var bar=document.createElement('div');bar.className='rtd-bar';
  bar.innerHTML='Ini <b>website demo</b> oleh Rantau Tech. Bisnes ini rekaan. <a href="/#contoh">Nak website macam ni?</a>';
  document.body.insertBefore(bar,document.body.firstChild);
  var m=document.createElement('div');m.className='rtd-m';
  m.innerHTML='<div class="rtd-c" role="dialog" aria-modal="true"><h4>Ini website demo 👋</h4><small>Dalam website sebenar, butang ni terus buka WhatsApp bisnes dengan mesej ini:</small><pre id="rtd-msg"></pre><small>Nak website macam ni untuk bisnes anda? Dari RM499, siap ~7 hari.</small><div class="b"><button type="button" id="rtd-x">Tutup</button><a id="rtd-wa" target="_blank" rel="noopener">WhatsApp Rantau Tech</a></div></div>';
  document.body.appendChild(m);
  document.getElementById('rtd-wa').href='https://wa.me/'+RT+'?text='+encodeURIComponent('Hi Rantau Tech! Saya tengok website demo '+document.title.split('·')[0].trim()+'. Saya nak website macam tu untuk bisnes saya.');
  function close(){m.classList.remove('on')}
  document.getElementById('rtd-x').onclick=close;m.onclick=function(e){if(e.target===m)close()};
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  window.rtDemoWA=function(msg){document.getElementById('rtd-msg').textContent=msg;m.classList.add('on')};
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-wa]');if(!a)return;e.preventDefault();rtDemoWA(a.getAttribute('data-wa'))});
})();
