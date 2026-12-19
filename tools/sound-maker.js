/* Online sound-sticker preview: pick a video, choose the moment, hear it as a sticker. Runs fully in the browser. */
(function(){
var root=document.getElementById('snd-tool'); if(!root) return;
var ar=(document.documentElement.lang||'').indexOf('ar')===0;
var T=ar?{
 h:'🔊 جديد: جرّب ملصقاً بالصوت من الفيديو',
 p:'اختر فيديو من جهازك، وحدّد اللحظة، واسمعها كملصق بالصوت كما يظهر في المحادثة. كل شيء داخل متصفحك، والفيديو لا يُرفع.',
 pick:'اختر فيديو', start:'بداية اللحظة', len:'مدة الملصق', s:'ث', tap:'اضغط على الملصق لتسمعه 🔊',
 ready:'ملصقك بالصوت جاهز للتجربة!', cta:'كمّله في التطبيق وأضفه إلى واتساب بصوته',
 note:'التطبيق المجاني يضيف الملصق بصوته إلى واتساب مباشرة (أندرويد 10 فأعلى، وآخر إصدار من واتساب).',
 err:'تعذّر تشغيل هذا الفيديو في المتصفح. جرّب فيديو MP4.'
}:{
 h:'🔊 New: try a sticker with sound from a video',
 p:'Pick a video, choose the moment, and hear it as a sound sticker, just like in a chat. Everything stays in your browser; the video is never uploaded.',
 pick:'Pick a video', start:'Moment starts at', len:'Sticker length', s:'s', tap:'Tap the sticker to hear it 🔊',
 ready:'Your sound sticker is ready to try!', cta:'Finish it in the app and add it to WhatsApp with sound',
 note:'The free app adds the sticker to WhatsApp with its sound directly (Android 10 or newer, latest WhatsApp).',
 err:'This video can\'t play in your browser. Try an MP4.'
};
var url=root.getAttribute('data-play');
root.innerHTML='<h2>'+T.h+'</h2><p>'+T.p+'</p>'+
'<label class="st-up">'+T.pick+'<input type="file" accept="video/*" hidden></label>'+
'<div class="st-body" hidden>'+
 '<div class="st-chat"><div class="st-bubble"><video playsinline muted loop></video><span class="st-badge">🔊</span></div><div class="st-tap">'+T.tap+'</div></div>'+
 '<label class="st-row">'+T.start+' <b class="st-sv">0.0'+T.s+'</b><input type="range" class="st-start" min="0" max="0" step="0.1" value="0"></label>'+
 '<label class="st-row">'+T.len+' <b class="st-lv">5'+T.s+'</b><input type="range" class="st-len" min="2" max="10" step="1" value="5"></label>'+
 '<p class="st-ok">✅ '+T.ready+'</p>'+
 '<a class="st-cta" data-place="sound-tool" href="'+url+'">'+T.cta+' 🔊</a><p class="st-note">'+T.note+'</p>'+
'</div><p class="st-err" hidden>'+T.err+'</p>';
var css=document.createElement('style');css.textContent=
'#snd-tool{background:#EEF4FF;border:2px solid #2F5FE0;border-radius:18px;padding:18px;margin:22px 0;line-height:1.7}'+
'#snd-tool h2{margin:0 0 6px}#snd-tool .st-up{display:inline-block;background:#2563EB;color:#fff;font-weight:700;padding:12px 20px;border-radius:14px;cursor:pointer}'+
'#snd-tool .st-chat{background:#E7DED4;border-radius:16px;padding:18px;margin:14px 0;text-align:center}'+
'#snd-tool .st-bubble{position:relative;display:inline-block;width:200px;height:200px;cursor:pointer}'+
'#snd-tool video{width:200px;height:200px;object-fit:cover;border-radius:28px;box-shadow:0 4px 14px rgba(0,0,0,.18);background:#fff}'+
'#snd-tool .st-badge{position:absolute;top:-8px;'+(ar?'right':'left')+':-8px;background:#FF7A00;color:#fff;border-radius:50%;width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 2px 6px rgba(0,0,0,.2)}'+
'#snd-tool .st-bubble.on .st-badge{animation:stp .6s infinite alternate}@keyframes stp{to{transform:scale(1.18)}}'+
'#snd-tool .st-tap{font-size:14px;color:#3b3b3b;margin-top:8px}#snd-tool .st-row{display:block;margin:10px 0;font-weight:600}'+
'#snd-tool input[type=range]{width:100%}#snd-tool .st-ok{font-weight:700;color:#15803D}'+
'#snd-tool .st-cta{display:inline-block;background:#22C55E;color:#fff;font-weight:800;padding:13px 20px;border-radius:999px;text-decoration:none}'+
'#snd-tool .st-note{font-size:13px;color:#475569}#snd-tool .st-err{color:#B91C1C;font-weight:600}';
document.head.appendChild(css);
var q=function(s){return root.querySelector(s)};
var v=q('video'),b=q('.st-bubble'),st=q('.st-start'),ln=q('.st-len'),body=q('.st-body'),err=q('.st-err'),cur=null;
function seg(){return {a:+st.value,len:+ln.value}}
function loop(){var g=seg();if(v.currentTime<g.a||v.currentTime>g.a+g.len){v.currentTime=g.a}}
v.addEventListener('timeupdate',loop);
q('input[type=file]').addEventListener('change',function(e){
 var f=e.target.files&&e.target.files[0];if(!f)return;if(cur)URL.revokeObjectURL(cur);
 cur=URL.createObjectURL(f);v.src=cur;err.hidden=true;
 v.onloadedmetadata=function(){var d=v.duration||0;st.max=Math.max(0,d-2).toFixed(1);ln.max=Math.min(10,Math.max(2,Math.floor(d)));
  if(+ln.value>+ln.max)ln.value=ln.max;q('.st-lv').textContent=ln.value+T.s;body.hidden=false;v.currentTime=0;v.muted=true;v.play().catch(function(){});
  try{gtag('event','sound_tool_video',{lang:ar?'ar':'en'})}catch(x){}};
 v.onerror=function(){err.hidden=false;body.hidden=true};
});
st.addEventListener('input',function(){q('.st-sv').textContent=(+st.value).toFixed(1)+T.s;v.currentTime=+st.value});
ln.addEventListener('input',function(){q('.st-lv').textContent=ln.value+T.s});
b.addEventListener('click',function(){v.muted=!v.muted;b.classList.toggle('on',!v.muted);v.currentTime=+st.value;v.play().catch(function(){});
 if(!v.muted){try{gtag('event','sound_tool_play',{lang:ar?'ar':'en'})}catch(x){}}});
q('.st-cta').addEventListener('click',function(){try{gtag('event','play_click',{place:'sound-tool'})}catch(x){}});
})();
