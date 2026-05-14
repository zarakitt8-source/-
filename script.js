// ── النجوم ──────────────────────────────────────────────
(()=>{
  const c=document.getElementById('stars');
  for(let i=0;i<85;i++){
    const s=document.createElement('div');s.className='star';
    const z=Math.random()*2.3+.4;
    s.style.cssText=`width:${z}px;height:${z}px;top:${Math.random()*100}%;left:${Math.random()*100}%;--d:${(Math.random()*3+2).toFixed(1)}s;--dl:${(Math.random()*3).toFixed(1)}s`;
    c.appendChild(s);
  }
})();

// ── أشرطة الموجة ────────────────────────────────────────
const bars=[];
(()=>{
  const wf=document.getElementById('wf');
  for(let i=0;i<40;i++){
    const b=document.createElement('div');b.className='wb';
    b.style.setProperty('--wd',(0.7+Math.random()*1.3).toFixed(2)+'s');
    b.style.setProperty('--wdl',(Math.random()*1.5).toFixed(2)+'s');
    b.style.height='6px';wf.appendChild(b);bars.push(b);
  }
})();

// ── الكلمات مع التوقيتات الدقيقة ────────────────────────
const LY=[
  // المقطع الأول
  {t:1.0,   x:'على جبين سعادتي وأفكاري'},
  {t:6.0,   x:'تجري الحروف بأشواق وأزهار'},
  {t:11.0,  x:'هذي هيا قد سرت للسعد في أمل'},
  {t:16.0,  x:'تروي الجمال بألحان وأطيار'},
  {t:20.8,  x:''},
  // الكورس
  {t:21.5,  x:'آه عروسة النور تاج البدر يبرزها'},
  {t:27.0,  x:'نجمًا يشع بأنوار وأنوار'},
  {t:31.5,  x:'مبارك زوجها جاءت على درر'},
  {t:36.0,  x:'زوج النقاء بتتويج وإبهاري'},
  {t:41.5,  x:''},
  // الجسر
  {t:42.0,  x:'كل القلوب تناهت في السنا فرحًا'},
  {t:47.0,  x:'بالحسن يبرق في حسن وإصرار'},
  {t:51.5,  x:'كل القلوب تناهت في السنا فرحًا'},
  {t:57.0,  x:'بالحسن يبرق في حسن وإصرار'},
  {t:62.5,  x:''},
  // تكرار المقطع
  {t:63.0,  x:'على جبين سعادتي وأفكاري'},
  {t:68.0,  x:'تجري الحروف بأشواق وأزهار'},
  {t:73.0,  x:'هذي هيا قد سرت للسعد في أمل'},
  {t:78.5,  x:'تروي الجمال بألحان وأطيار'},
  {t:84.0,  x:''},
  // تكرار الكورس
  {t:84.5,  x:'آه عروسة النور تاج البدر يبرزها'},
  {t:91.0,  x:'نجمًا يشع بأنوار وأنوار'},
  {t:97.0,  x:'مبارك زوجها جاءت على درر'},
  {t:103.0, x:'زوج النقاء بتتويج وإبهاري'},
  {t:107.5, x:''},
  // المقطع الثاني
  {t:108.0, x:'آه أسماء ترسمها ألحان الوفا كلمًا'},
  {t:114.0, x:'يبدو بديعًا على خير وإيثار'},
  {t:119.0, x:'ومريم ترتوي بالحب قد بعثت'},
  {t:124.0, x:'الفرحة فرحة تروى بأمطار'},
  {t:129.0, x:'كذاك شيماء تسقي الروح بهجتها'},
  {t:135.0, x:'وتنتقي حبها من غير إقتار'},
  {t:141.5, x:''},
  // الخاتمة
  {t:142.0, x:'كل التباريك تجري يا هيا وبها'},
  {t:148.0, x:'كل الدعاء إلى رحماننا الباري'},
  {t:154.0, x:'بأن يفيض عليك الله نعمته'},
  {t:160.0, x:'ذرية تزدهي في كوننا الساري'},
];

// ── بناء عناصر الكلمات ──────────────────────────────────
const lb=document.getElementById('lb');
const els=[];
LY.forEach(l=>{
  if(l.x===''){
    const b=document.createElement('div');b.className='lbr';lb.appendChild(b);els.push(null);
  } else {
    const d=document.createElement('div');d.className='ll';d.textContent=l.x;lb.appendChild(d);els.push(d);
  }
});

// ── المشغّل ──────────────────────────────────────────────
const aud=document.getElementById('aud');
const bp=document.getElementById('bp');
const iplay=document.getElementById('iplay');
const ipause=document.getElementById('ipause');
let playing=false,raf;

const fmt=s=>{s=Math.floor(s||0);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};

function setPlay(v){
  playing=v;
  iplay.style.display=v?'none':'block';
  ipause.style.display=v?'block':'none';
  bars.forEach(b=>b.classList.toggle('on',v));
  document.getElementById('ldot').style.animationPlayState=v?'running':'paused';
  if(v)loop();else cancelAnimationFrame(raf);
}

function loop(){
  const p=aud.duration?(aud.currentTime/aud.duration)*100:0;
  document.getElementById('pf').style.width=p+'%';
  document.getElementById('tc').textContent=fmt(aud.currentTime);
  if(playing)bars.forEach(b=>{b.style.height=(4+Math.random()*36)+'px';});

  // مزامنة الكلمات
  const ct=aud.currentTime;
  let ai=-1;
  for(let i=0;i<LY.length;i++){
    if(LY[i].x!==''&&ct>=LY[i].t) ai=i;
  }
  els.forEach((el,i)=>{
    if(!el)return;
    if(i===ai){
      if(!el.classList.contains('active')){
        el.classList.remove('past');
        el.classList.add('active');
        el.scrollIntoView({behavior:'smooth',block:'center'});
      }
    } else if(LY[i].t<ct){
      el.classList.remove('active');el.classList.add('past');
    } else {
      el.classList.remove('active','past');
    }
  });
  if(playing)raf=requestAnimationFrame(loop);
}

// ── الأحداث ──────────────────────────────────────────────
bp.addEventListener('click',()=>{
  if(playing){aud.pause();setPlay(false);}
  else{aud.play().catch(()=>{});setPlay(true);}
});
document.getElementById('bb').addEventListener('click',()=>{
  aud.currentTime=Math.max(0,aud.currentTime-10);
});
document.getElementById('bf').addEventListener('click',()=>{
  aud.currentTime=Math.min(aud.duration||0,aud.currentTime+10);
});
aud.addEventListener('loadedmetadata',()=>{
  document.getElementById('tt').textContent=fmt(aud.duration);
});
aud.addEventListener('ended',()=>{
  setPlay(false);
  document.getElementById('pf').style.width='100%';
});
document.getElementById('vol').addEventListener('input',e=>{
  aud.volume=+e.target.value;
});
aud.volume=0.85;
document.getElementById('pw').addEventListener('click',e=>{
  if(!aud.duration)return;
  const r=e.currentTarget.getBoundingClientRect();
  aud.currentTime=((e.clientX-r.left)/r.width)*aud.duration;
});
