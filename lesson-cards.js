(() => {
  'use strict';
  const dataset=window.OGE_CLASS_DATA;
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const bridge=()=>window.OGE_STATE_BRIDGE;
  const state=k=>bridge().read().course2027?.[k]?.value;
  const key=(w,p,n,cards)=>'deck:w'+w+':'+p+':'+(cards[n][3]||n);
  const normal=s=>s.toLowerCase().trim().replace(/\s+/g,' ');
  function getDeck(w,p){
    const prefix='deck-own:'+w+':'+p+':';
    const own=Object.entries(bridge().read().course2027||{}).filter(([k,r])=>k.startsWith(prefix)&&Array.isArray(r?.value)&&r.value.length===3&&r.value.every(s=>typeof s==='string')).sort(([a],[b])=>a.localeCompare(b));
    const extra=w===8&&p===1?[...dataset.stateGroups.flatMap(group=>group[1]),dataset.stative.find(card=>card[0]==='think')].map(([en,ru,ex])=>{const pair=dataset.doubleMeanings.find(row=>row[0]===en);return [en,ru,pair?pair[1]+' '+pair[3]:ex,'state-'+en]}):[];
    return [...dataset.words(w,p),...extra,...own.map(([id,r])=>[...r.value,id.slice(prefix.length)])];
  }
  function page(w,p){
    if(!Number.isInteger(w)||w<8||w>28)w=window.OGE_COURSE_SCHEDULE.current();
    p=Number(p===1);const cards=getDeck(w,p);
    const stored=state('deck-pos:'+w+':'+p)||{},n=stored.id?Math.max(0,cards.findIndex(x=>x[3]===stored.id)):Number.isInteger(stored.n)&&stored.n>=0&&stored.n<cards.length?stored.n:0;
    return '<section class="flash-area" data-deck="'+w+'" data-part="'+p+'" data-card="'+n+'"><a href="#/курс-неделя?week='+w+'">← Домашние задания недели</a><h1>'+esc(w===8?(p?'Глаголы состояния и слова встречи':'Глаголы состояния'):window.OGE_WORKSHOPS[w-8][0])+'</h1><p>Карточки после '+(p+1)+'-го урока. Вспомни перевод, переверни карточку и произнеси пример.</p><div class="row wrap"><label>Неделя <select data-deck-week>'+window.OGE_WORKSHOPS.map((t,i)=>'<option value="'+(i+8)+'" '+(w===i+8?'selected':'')+'>'+esc(t[0])+'</option>').join('')+'</select></label><label>Набор <select data-deck-part><option value="0">После урока 1</option><option value="1" '+(p?'selected':'')+'>После урока 2</option></select></label></div>'+(w===8&&p===1?'<button class="btn btn-outline" data-deck-action="states">К глаголам состояния</button>':'')+'<div data-deck-body>'+face(w,p,n,false,!!stored.reverse)+'</div><details><summary>Добавить свою карточку</summary><form data-new-card><label>Слово или выражение <input name="en" class="field" required maxlength="100"></label><label>Перевод <input name="ru" class="field" required maxlength="180"></label><label>Свой пример на английском <input name="example" class="field" maxlength="250"></label><button class="btn btn-primary" type="submit">Добавить в этот набор</button><p role="status"></p></form></details></section>';
  }
  function face(w,p,n,open,reverse){
    const cards=getDeck(w,p),[en,ru,example]=cards[n],records=bridge().read().course2027||{},s=records[key(w,p,n,cards)]?.value,due=cards.filter((_,i)=>(records[key(w,p,i,cards)]?.value?.due||0)<=Date.now()).length;
    return '<p>Карточка '+(n+1)+' из '+cards.length+' · К повторению сейчас: '+due+'</p><button class="flash-face" data-deck-action="flip" aria-expanded="'+open+'"><b>'+esc(open?(reverse?en:ru):(reverse?ru:en))+'</b><small>'+esc(open?example:'Нажми, чтобы увидеть ответ')+'</small></button><div class="row wrap"><button class="btn btn-outline" data-deck-action="reverse">'+(reverse?'Сначала английский':'Сначала русский')+'</button><button class="btn btn-outline" data-deck-action="prev">← Назад</button><button class="btn btn-outline" data-deck-action="next">Дальше →</button></div>'+
      (open?window.OGE_DANIEL.control(en+(example?'. '+example:'')):'')+
      (open?'<div class="row wrap"><button class="btn btn-outline" data-deck-action="again">Ещё учу</button><button class="btn btn-primary" data-deck-action="known">Помню</button></div>':'')+
      '<p class="small">'+(s?.due?'Следующее повторение этой карточки: '+new Date(s.due).toLocaleDateString('ru-RU')+'.':'Первая встреча с этой карточкой.')+'</p>'+
      '<details><summary>Проверить себя перед устным опросом</summary><label>Как по-английски «'+esc(ru)+'»? <input class="field" data-card-dictation autocomplete="off" autocapitalize="none"></label><button class="btn btn-outline" data-deck-action="test">Проверить слово</button><p data-dictation-status role="status"></p></details><p role="status" data-card-status></p>';
  }
  document.addEventListener('submit',e=>{
    if(!e.target.matches('[data-new-card]'))return;
    e.preventDefault();
    const form=e.target,root=form.closest('[data-deck]'),w=+root.dataset.deck,p=+root.dataset.part;
    const values=['en','ru','example'].map(k=>form.elements[k].value.trim());
    if(!values[0]||!values[1])return;
    if(getDeck(w,p).some(x=>normal(x[0])===normal(values[0])&&normal(x[1])===normal(values[1]))){form.querySelector('[role=status]').textContent='Такая карточка уже есть в этом наборе.';return}
    const id=crypto.randomUUID(),ok=bridge().saveCourse('deck-own:'+w+':'+p+':'+id,values);
    if(!ok){form.querySelector('[role=status]').textContent='Не удалось сохранить карточку.';return}
    const n=getDeck(w,p).findIndex(x=>x[3]===id);
    bridge().saveCourse('deck-pos:'+w+':'+p,{n,reverse:false,id});
    root.dataset.card=n;root.querySelector('[data-deck-body]').innerHTML=face(w,p,n,false,false);
    form.reset();form.querySelector('[role=status]').textContent='Карточка добавлена и открыта для повторения.';
  });
  document.addEventListener('change',e=>{
    if(!e.target.matches('[data-deck-week],[data-deck-part]'))return;
    const root=e.target.closest('[data-deck]');location.hash='#/слова-урока?week='+root.querySelector('[data-deck-week]').value+'&part='+root.querySelector('[data-deck-part]').value;
  });
  document.addEventListener('click',e=>{
    const btn=e.target.closest('[data-deck-action]');if(!btn)return;const root=btn.closest('[data-deck]'),a=btn.dataset.deckAction,w=+root.dataset.deck,p=+root.dataset.part;
    let n=+root.dataset.card,reverse=!!state('deck-pos:'+w+':'+p)?.reverse,open=false;
    const cards=getDeck(w,p),old=state(key(w,p,n,cards))||{},now=Date.now();let msg='';
    if(a==='states'){n=cards.findIndex(card=>card[3]==='state-like')}
    else if(a==='flip')open=btn.getAttribute('aria-expanded')!=='true';
    else if(a==='reverse')reverse=!reverse;
    else if(a==='test'){
      const input=root.querySelector('[data-card-dictation]'),answer=input.value;if(!answer.trim())return;
      const valid=[cards[n][0]];if(w===8&&!p&&cards[n][0]==='belong to')valid.push('belong');const ok=valid.some(en=>normal(answer)===normal(en));
      bridge().saveCourse('deck-attempt:'+key(w,p,n,cards),{answer,correct:ok}, {type:'practice',data:{topic:'Слова урока',items:[{id:key(w,p,n,cards),domain:'Словарь',topic:cards[n][0],correct:ok}]}});
      if(!ok)bridge().saveCourse(key(w,p,n,cards),{...old,level:0,due:now});
      root.querySelector('[data-dictation-status]').textContent=ok?'Верно. '+cards[n][2]:'Повтори: '+cards[n][0]+'. '+cards[n][2];return;
    }else if(a==='known'||a==='again'){
      const level=a==='known'?Math.min(5,(old.level||0)+1):0;
      const good=bridge().saveCourse(key(w,p,n,cards),{level,due:level?now+[1,3,7,14,30][level-1]*86400000:now,seen:now});
      if(!good){root.querySelector('[data-card-status]').textContent='Не удалось сохранить отметку.';return}
      const order=Array.from({length:cards.length},(_,k)=>(n+k+1)%cards.length);
      n=order.find(j=>j!==n&&(state(key(w,p,j,cards))?.due||0)<=now)??order[0];
      msg=a==='known'?'Запомнила. Повторение запланировано.':'Карточка осталась в повторении.';
    }else n=(n+(a==='prev'?-1:1)+cards.length)%cards.length;
    if(a!=='flip')bridge().saveCourse('deck-pos:'+w+':'+p,{n,reverse,id:cards[n][3]||null});
    root.dataset.card=n;root.querySelector('[data-deck-body]').innerHTML=face(w,p,n,open,reverse);root.querySelector('[data-card-status]').textContent=msg;
  });
  window.OGE_LESSON_CARDS={page};
})();
