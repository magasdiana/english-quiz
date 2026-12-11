const $=s=>document.querySelector(s),app=$('#app');
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
let S={xp:0,known:[],level:null};
try{S=Object.assign(S,JSON.parse(localStorage.getItem('englishstep')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('englishstep',JSON.stringify(S))}catch(e){}};
const addXP=n=>{S.xp+=n;save();$('#xp').textContent='⭐ '+S.xp};
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.8;speechSynthesis.speak(u)}catch(e){}}

/* ---------- КВІЗ-ДВИГУН ---------- */
function prep(q){const c=q[1][q[2]],o=shuffle(q[1]);return{q:q[0],o,a:o.indexOf(c),lv:q[3],e:q[4]}}
function quiz(title,items,done){
  let i=0,sc=0,log=[];
  const show=()=>{
    if(i>=items.length)return done(sc,items.length,log);
    const it=items[i];
    app.innerHTML=`<div class="card"><div class="meta">${title} · ${i+1} з ${items.length}</div><div class="bar"><i style="width:${i/items.length*100}%"></i></div>
    <h2>${it.q}</h2>${it.say?`<button class="ghost" onclick="speak('${it.say}')">🔊 Послухати</button>`:''}
    <div class="opts">${it.o.map((o,k)=>`<button class="opt" data-k="${k}">${o}</button>`).join('')}</div><div id="fb"></div></div>`;
    app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  };
  const pick=k=>{
    const it=items[i],bs=app.querySelectorAll('.opt'),ok=k===it.a;
    bs.forEach(b=>b.disabled=true);bs[it.a].classList.add('ok');
    if(ok){sc++;addXP(10)}else bs[k].classList.add('bad');
    log.push({lv:it.lv,ok});
    $('#fb').innerHTML=`<p class="fb">${ok?'✅ Правильно! +10':'❌ Правильно: '+it.o[it.a]}${it.e?'<br><span class="mut">'+it.e+'</span>':''}</p><button class="btn" id="nx">Далі</button>`;
    $('#nx').focus();$('#nx').onclick=()=>{i++;show()};
  };
  show();
}
const result=(back,label)=>(sc,n)=>{app.innerHTML=`<div class="card"><h2>${sc>=n*.8?'🎉 Чудово!':sc>=n*.5?'👍 Непогано!':'💪 Ще потренуємось'}</h2><p>Правильно: <b>${sc} з ${n}</b></p><button class="btn" onclick="${back}()">${label}</button><button class="ghost" onclick="home()">На головну</button></div>`};

/* ---------- ЕКРАНИ ---------- */
function home(){
  $('#xp').textContent='⭐ '+S.xp;
  app.innerHTML=`<h1>Привіт! Вчимо англійську крок за кроком</h1>
  <p class="mut">Слова, неправильні дієслова й граматика. Натискайте 🔊, щоб почути вимову. Прогрес зберігається на цьому пристрої.</p>
  <div class="grid">
  <button class="tile main" onclick="test()"><div class="e">🎯</div><b>Тест рівня</b><span>${S.level?'Ваш рівень: '+S.level+' — пройти ще раз':'18 питань, 5 хвилин, приблизний рівень A1–B1'}</span></button>
  <button class="tile" onclick="cards()"><div class="e">🃏</div><b>Слова: картки</b><span>Вивчено: ${S.known.length} з ${W.length}</span></button>
  <button class="tile" onclick="wquiz()"><div class="e">⚡</div><b>Слова: гра</b><span>Обери правильний переклад</span></button>
  <button class="tile" onclick="verbs()"><div class="e">📋</div><b>Неправильні дієслова</b><span>Таблиця з вимовою</span></button>
  <button class="tile" onclick="vquiz()"><div class="e">🧩</div><b>Дієслова: гра</b><span>Яка форма правильна?</span></button>
  <button class="tile" onclick="grammar()"><div class="e">📘</div><b>Граматика</b><span>Коротко і з прикладами</span></button>
  <button class="tile" onclick="gquiz()"><div class="e">✏️</div><b>Граматика: практика</b><span>Вправи на речення</span></button>
  </div>`;
}
function test(){
  const pool=['A1','A2','B1'].flatMap(l=>shuffle(Q.filter(q=>q[3]==l)).slice(0,6)).map(prep);
  quiz('Тест рівня',pool,(sc,n,log)=>{
    const pc=l=>{const a=log.filter(x=>x.lv==l);return a.filter(x=>x.ok).length/a.length};
    const lv=pc('A1')<.5?'A1 (початковий)':pc('A2')<.5?'A1+':pc('B1')<.5?'A2 (елементарний)':'B1 (середній)';
    S.level=lv;save();addXP(30);
    app.innerHTML=`<div class="card"><div class="mut">Ваш приблизний рівень</div><div class="lvl">${lv.split(' ')[0]}</div>
    <p>Правильно: <b>${sc} з ${n}</b>. Це орієнтовна оцінка, не офіційний тест.</p>
    <p>${pc('A1')<.8?'Почніть зі слів і дієслова to be, Present Simple.':pc('A2')<.8?'Додайте минулий час і неправильні дієслова.':'Час для Present Perfect, пасиву й умовних речень.'}</p>
    <button class="btn" onclick="cards()">Вчити слова</button><button class="ghost" onclick="home()">На головну</button></div>`;
  });
}
let deck=[],di=0,shown=false;
function cards(){deck=shuffle(W.filter(w=>!S.known.includes(w[0])));di=0;card()}
function card(){
  if(!deck.length||di>=deck.length){app.innerHTML=`<div class="card"><h2>🎉 Усі картки пройдено</h2><p>Вивчено слів: ${S.known.length} з ${W.length}.</p><button class="btn" onclick="home()">На головну</button></div>`;return}
  const w=deck[di];shown=false;
  app.innerHTML=`<div class="meta">Картка ${di+1} з ${deck.length}</div><div class="bar"><i style="width:${di/deck.length*100}%"></i></div>
  <div class="card flip" id="fl" tabindex="0"><div class="big">${w[0]}</div><div class="read">${w[2]}</div><button class="ghost" id="sp">🔊 Послухати</button><div class="mut" id="tr">Натисніть, щоб побачити переклад</div></div>
  <button class="btn" id="kn">Знаю ✓</button><button class="ghost" id="nk">Ще вчу</button>`;
  speak(w[0]);
  $('#sp').onclick=e=>{e.stopPropagation();speak(w[0])};
  const f=()=>{shown=!shown;$('#tr').innerHTML=shown?'<b style="font-size:24px;color:var(--ink)">'+w[1]+'</b>':'Натисніть, щоб побачити переклад'};
  $('#fl').onclick=f;$('#fl').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();f()}};
  $('#kn').onclick=()=>{if(!S.known.includes(w[0]))S.known.push(w[0]);addXP(5);di++;card()};
  $('#nk').onclick=()=>{di++;card()};
}
function wquiz(){
  const items=shuffle(W).slice(0,10).map(w=>{
    const rev=Math.random()<.4,others=shuffle(W.filter(x=>x!==w)).slice(0,3),i=rev?0:1;
    const opts=[w[i?1:0],...others.map(x=>x[i?1:0])],o=shuffle(opts);
    return{q:rev?`Як англійською: «${w[1]}»?`:`Що означає <span class="read">${w[0]}</span>?`,say:rev?null:w[0],o,a:o.indexOf(w[i?1:0]),lv:'W',e:`${w[0]} — читається «${w[2]}»`};
  });
  quiz('Слова',items,result('wquiz','Ще раз'));
}
function verbs(){
  app.innerHTML=`<div class="card"><h2>Неправильні дієслова</h2><p class="mut">Три форми: V1 (звичайна), V2 (минулий час), V3 (з have). Жовтим — як читається.</p><div class="scroll"><table><tr><th>V1</th><th>V2</th><th>V3</th><th>Переклад</th></tr>
  ${V.map(v=>`<tr><td><b>${v[0]}</b><small>${v[4]}</small></td><td><b>${v[1]}</b><small>${v[5]}</small></td><td><b>${v[2]}</b><small>${v[6]}</small></td><td>${v[3]}<br><button class="ghost" style="padding:2px 8px" onclick="speak('${v[0]}, ${v[1].split(' / ')[0]}, ${v[2]}')">🔊</button></td></tr>`).join('')}
  </table></div><button class="btn" onclick="vquiz()">Перевірити себе</button></div>`;
}
function vquiz(){
  const items=shuffle(V).slice(0,10).map(v=>{
    const f=Math.random()<.5?1:2,lab=f==1?'минулий час (V2)':'3-тя форма (V3)',ans=v[f];
    const o=shuffle([ans,...shuffle(V.filter(x=>x[f]!=ans).map(x=>x[f])).slice(0,3)]);
    return{q:`<span class="read">${v[0]}</span> — ${lab}?`,say:v[0],o,a:o.indexOf(ans),lv:'V',e:`${v[0]} – ${v[1]} – ${v[2]} («${v[4]} – ${v[5]} – ${v[6]}»)`};
  });
  quiz('Дієслова',items,result('vquiz','Ще раз'));
}
function grammar(){
  app.innerHTML=`<div class="card"><h2>Граматика</h2>${G.map(g=>`<details><summary>${g[0]}</summary>${g[1]}</details>`).join('')}<button class="btn" onclick="gquiz()">Практика</button></div>`;
}
function gquiz(){quiz('Граматика',shuffle(Q).slice(0,10).map(prep),result('gquiz','Ще раз'))}
home();