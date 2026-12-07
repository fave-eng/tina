/* Календарь использует номера действующей программы и существующий снимок ученицы. */
(() => {
  'use strict';
  const P = window.OGE_PROGRAM, L = window.OGE_LESSONS, coach = window.OGE_STUDY_COACH;
  const first = 8, last = 28, day = 86400000;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const normal = value => String(value ?? '').trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
  const dateLabel = date => new Intl.DateTimeFormat('ru', {day:'numeric',month:'long',timeZone:'UTC'}).format(date);
  const start = Date.UTC(2026,9,12);
  const current = () => Math.max(first, Math.min(last,Math.floor((Date.now()+5*3600000-start)/(7*day))));
  const dates = i => dateLabel(start+i*7*day)+' – '+dateLabel(Math.min(start+(i*7+6)*day,Date.UTC(2027,4,1)));
  const url = i => '#/курс-неделя?week='+i;
  const bridge = () => window.OGE_STATE_BRIDGE;
  const get = (state,k) => state.course2027?.[k]?.value;
  const noteKey = (i,key) => key==='talk' && i<12 ? (i===8?'note:speaking':'dec-note:dec'+(i-7)) : 'work:w'+i+':'+key;
  const wordsIn = s => String(s||'').trim().split(/\s+/).filter(Boolean).length;
  const bank = new Map();
  function build(i) {
    if(bank.has(i))return bank.get(i);
    const t = window.OGE_WORKSHOPS[i-first], w = P.weeks[i];
    const dec = i>8 && i<12 ? window.OGE_DECEMBER.weeks[i-9] : null;
    const sourceIndex = i<12 ? [2,4,6,8][i-8] : i;
    const tip = coach.tips(sourceIndex);
    if(i===8)Object.assign(tip,{title:'Present Simple и Present Continuous',example:'I usually walk to school, but this week I am taking the bus.',nuance:'Привычное действие выражаем Present Simple: I walk, she walks. В вопросе после does глагол теряет окончание: Does she walk? Временное действие выражаем am/is/are + V-ing. В примере привычка сохраняется, но на этой неделе способ передвижения изменился.'});
    let reading=L.reading(i), words=coach.words(i,1).words.slice(0,8);
    let grammar=L.questions(sourceIndex,'grammar');
    const unique = list => list.filter((q,j)=>list.findIndex(x=>x.question===q.question)===j);
    const practice=(q,k,mode='choose')=>{
      const key='work:w'+i+':'+k+':'+q.id;
      const shift=q.options?[...key].reduce((n,ch)=>n+ch.charCodeAt(0),0)%q.options.length:0;
      const options=q.options?.slice(shift).concat(q.options.slice(0,shift));
      let question=q.question;
      if(/said she ___ busy|told me he ___ jazz|asked where I ___/.test(question))question+=' Используй согласование времён, перенося действие в прошлое.';
      if(question==='You ___ smoke in this building.')question+=' A sign says “No smoking”.';
      if(question==='These ___ my notebooks.')question+=' Use the present tense.';
      if(question==='My friends ___ football every weekend.')question+=' Describe their current routine.';
      if(question==='The ___ of the city is increasing. (POPULATE)')question+=' More people live here each year.';
      if(question==='Her ___ was unexpected. (ARRIVE)')question+=' Use the noun for the event.';
      if(question==='The text gives no information about the ticket price.')question+=' Evaluate “The ticket costs £5”.';
      return {...q,question,options,key,mode};
    };
    let lesson=unique([...coach.makeExtra(sourceIndex),...grammar]).slice(0,7).map(q=>practice(q,'learn'));
    let hw=unique([...grammar.slice(6),...L.questions(sourceIndex,'exam').filter(q=>q.id.startsWith('g'))]).filter(q=>!lesson.some(x=>x.question===q.question)).slice(0,6).map(q=>practice(q,'home'));
    let inquiry=reading.items.map(([question,answer],j)=>practice({id:'read'+j,question,answer,options:['True','False','Not stated'],explain:answer==='Not stated'?'В тексте нет сведений, позволяющих проверить всё утверждение.':'Сопоставь утверждение с описанием событий в тексте.'},'read'));
    if(i>=12){
      if(i===15)inquiry[0].question='The editors publish articles without checking them.';
      if(i===19)inquiry[1].question='Mark now studies for four hours at a time.';
      if(i===28)inquiry[2].question='Alice plans to interview three more adults next week.';
      const sentences=reading.text.match(/[^.!?]+[.!?]+/g);
      inquiry.forEach((q,j)=>{
        const n=window.OGE_READING_EVIDENCE[i-12][j];
        if(n)q.explain='Сравни с фразой из текста: '+sentences[n-1].trim();
      });
    }
    if(i<12){
      const drows=(group,rows)=>rows.map(([question,answer,explain],j)=>({question,answer,explain,mode:'type',key:'dec-answer:'+dec.id+':'+group+':'+j,checked:'dec-check:'+dec.id+':'+group+':'+j}));
      const frows=prefix=>window.OGE_COURSE2027.questions.filter(row=>row[0][0]===prefix).map(([id,question,answer,explain])=>({key:'answer:'+id,checked:'check:'+id,question,answer,explain,mode:'type'}));
      reading={text:dec?dec.text:'Mia usually walks to school with her brother. This week he is ill, so she is taking the bus. She likes walking because she can talk to her friends on the way.'};
      lesson=dec?drows('grammarItems',dec.grammarItems):frows('g');
      hw=dec?drows('home',dec.home):frows('h');
      inquiry=dec?drows('readItems',dec.readItems):frows('r');
      const pairs=dec?dec.vocab:'spend time — проводить время · take part in — участвовать · get on with — ладить · improve — улучшать · opportunity — возможность · be keen on — увлекаться';
      words=pairs.split(' · ').map(p=>{const [en,ru]=p.split(' — ');return {en,ru}});
    }
    const vocab=words.slice(0,6).map((word,j)=>{
      const opts=[word.en,...words.filter(x=>x.en!==word.en).slice(j%3,j%3+3).map(x=>x.en)];
      const offset=(i+j)%opts.length;
      return practice({id:'v'+j,question:'Как по-английски «'+word.ru+'»?',answer:word.en,options:opts.slice(offset).concat(opts.slice(0,offset)),explain:word.en+' — '+word.ru+'.'},'vocab');
    });
    const listen=L.listen(i), listening=listen.items.map(([question,answer,options],j)=>practice({id:'audio'+j,question,answer,options,explain:'Сверь услышанную деталь с текстом записи ниже.'},'listen'));
    if(i>=12){
      const [question,answer,explain]=window.OGE_WEEK_TRANSFORMS[i-12];
      hw.unshift(practice({id:'transform',question,answer,explain},'transfer','type'));
    }
    const items=[...lesson,...inquiry,...vocab,...hw,...listening];
    const info={i,w,t,reading,words,listen,lesson,hw,inquiry,vocab,listening,items,tip,dec};
    bank.set(i,info);return info;
  }
  const checkKey=q=>q.checked||'checked:'+q.key;
  const passed=(s,q)=>{const check=get(s,checkKey(q));return check?.correct===true&&check.answer===get(s,q.key)};
  function steps(i,s){
    const b=build(i), all=qs=>qs.every(q=>passed(s,q));
    const notes=k=>wordsIn(get(s,noteKey(i,k)))>=3;
    const prior=j=>!!s.sessions?.['w'+i+'-s'+j]?.passed;
    const credit=j=>prior(j)||!!s.sessions?.['w'+i+'-s'+j+'-v2027']?.passed;
    const letter=!!window.OGE_EMAIL35?.isWeekSubmitted?.('w'+i);
    return [credit(0)||(all(b.lesson)&&all(b.inquiry)),credit(1)||(all(b.vocab)&&notes('talk')&&!!get(s,noteKey(i,'oral'))),credit(2)||(all(b.hw)&&all(b.listening)&&notes('evidence')),letter&&(credit(2)||notes('revision'))];
  }
  function complete(i,s){return i>=first&&i<=last&&steps(i,s).every(Boolean)}
  function priorities(s){
    const seen=new Map();
    for(let j=first;j<=last;j++)for(const q of build(j).items){
      const r=get(s,checkKey(q));
      if(r?.correct===false&&!seen.has(j))seen.set(j,q.question);
    }
    const recommendations=[...seen].slice(-3).map(([j,q])=>'<li><a href="'+url(j)+'">'+escape(build(j).t[0])+'</a> · '+escape(q)+'</li>').join('');
    return '<article class="card"><h2>Моё повторение</h2>'+(recommendations?'<p>На следующей встрече начни с этих вопросов из своих попыток.</p><ul>'+recommendations+'</ul>':'<p>После проверки здесь появятся вопросы для повторения. На первой встрече пройди диагностику, затем сравни результат с разбором преподавателя.</p>')+'<a href="#/диагностика">Результат диагностики</a> · <a href="#/адаптивно">Практика по моим слабым темам</a></article>';
  }
  function schedule(){
    const i=current(),s=bridge().read();
    return `<section><span class="eyebrow">ПОДГОТОВКА ДО 1 МАЯ</span><h1>План Кристины</h1><p>Две встречи по часу, два домашних задания и письмо каждую неделю. Выбери дату, чтобы открыть домашнюю работу и карточки слов.</p><div class="row wrap"><a class="btn btn-primary" href="${url(i)}">Открыть неделю · ${dates(i)}</a><a class="btn btn-outline" href="#/интервалы">Неправильные глаголы</a><a class="btn btn-outline" href="#/карта-фипи">Карта ФИПИ</a></div><p><a href="#/диагностика">Моя диагностика</a> · <a href="#/старый-план">Предыдущий план и результаты</a> · <a href="#/дневник">Дневник</a></p>${priorities(s)}<div class="grid g-2">${window.OGE_WORKSHOPS.map((t,n)=>{const j=n+first,count=steps(j,s).filter(Boolean).length;return `<a class="card study-link" href="${url(j)}"><span class="eyebrow">${dates(j)}</span><h2>${escape(t[0])}</h2><p>${escape(build(j).tip.title)}</p><span>${count?count+' из 4 шагов':'Открыть ДЗ'} →</span></a>`}).join('')}</div></section>`;
  }
  const names=['Закрепление','Устная практика','ДЗ 1','ДЗ 2'];
  function progress(b,s){return steps(b.i,s).map((done,j)=>`<span class="pill ${done?'green':'gray'}">${names[j]} · ${done?'готово':'в работе'}</span>`).join(' ')}
  function question(q,s){
    const k=escape(q.key),a=get(s,q.key)||'',checked=get(s,checkKey(q));
    const field=q.mode==='type'?`<input class="field" data-work-answer="${k}" id="${k}" value="${escape(a)}" autocomplete="off">`:`<select class="select" data-work-answer="${k}" id="${k}"><option value="">Выбери ответ</option>${q.options.map(o=>`<option${o===a?' selected':''}>${escape(o)}</option>`).join('')}</select>`;
    return `<div class="task-box"><label for="${k}">${escape(q.question)}</label><div class="row wrap">${field}<button type="button" class="btn btn-outline btn-sm" data-work-check="${k}">Проверить</button></div><p class="small" role="status" id="feedback-${k}">${checked&&checked.answer===a?feedback(q,checked.correct):''}</p></div>`;
  }
  function feedback(q,ok){return escape((ok?'Верно. ':'Исправь и попробуй ещё раз. Правильный ответ: '+q.answer.split('|')[0]+'. ')+q.explain)}
  function notes(i,key,title,s){const id=noteKey(i,key);return `<label for="${id}">${title}</label><textarea class="field" rows="3" id="${id}" data-work-note="${id}">${escape(get(s,id)||'')}</textarea>`}
  function errors(b,s){const list=b.items.filter(q=>get(s,checkKey(q))?.correct===false);return list.length?`Вернись к ответам: ${list.map(q=>`<button type="button" class="btn btn-outline btn-sm" data-work-focus="${escape(q.key)}">${escape(q.question)}</button>`).join(' ')}`:'Сейчас нет проверенных ответов, которые требуют исправления.'}
  function week(i){
    if(!Number.isInteger(i)||i<first||i>last)return schedule();
    const b=build(i),s=bridge().read(),year=window.OGE_CLASS_DATA?.readingWeeks[i];
    const exercise=qs=>qs.map(q=>question(q,s)).join('');
    const cards=p=>'<a class="btn btn-outline" href="#/слова-урока?week='+i+'&part='+p+'">'+(i===8&&!p?'Глаголы состояния · карточки':'Карточки после урока '+(p+1))+'</a>';
    const oral=noteKey(i,'oral');
    return `<section data-course-week="${i}"><a href="#/план">← Все недели</a><p class="eyebrow">${dates(i)}</p><h1>Моя домашняя работа</h1><h2>${escape(b.t[0])}</h2><div class="row wrap">${cards(0)} ${cards(1)} <a href="#/практикум">Тренажёры</a></div><div class="row wrap" id="work-progress">${progress(b,s)}</div>
      <article class="card" id="work-part-2"><h2>ДЗ 1 · Грамматика и аудирование</h2><p>Выполни преобразования. Если ошиблась, прочитай пояснение и введи исправление.</p>${exercise(b.hw)}<h3>Послушай и ответь</h3><p>Прочитай вопросы и послушай запись дважды.</p><audio controls preload="none" src="assets/course-audio/w${i}.m4a"></audio>${exercise(b.listening)}<details><summary>Текст учебной записи</summary><p>${escape(b.listen.text)}</p></details>${notes(i,'evidence','Какая фраза помогла ответить? Запиши от трёх слов.',s)}</article>
      <article class="card" id="work-part-3"><h2>ДЗ 2 · Письмо и повторение</h2><p>Открой письмо от ${escape(window.OGE_EMAIL35_PROMPTS[i].friend)}. Ответь на все три вопроса, цель — 100–120 слов.</p><a class="btn btn-primary" href="#/письмо?week=${i+1}">Открыть полное письмо</a>${notes(i,'revision','После разбора запиши улучшенную фразу (от трёх слов).',s)}${cards(1)}</article>
      <article class="card" id="work-part-0"><h2>Самостоятельно · Экзаменационная практика</h2><a class="btn btn-outline" href="#/демоверсия?year=${year||2027}">Чтение ФИПИ · полный текст и задания 13–19</a><details><summary>Закрепление грамматики и учебное чтение</summary>${exercise(b.lesson)}<h3>Учебный текст</h3><p lang="en">${escape(b.reading.text)}</p>${exercise(b.inquiry)}</details></article>
      <article class="card" id="work-part-1"><h2>Самостоятельно · Лексика и устный ответ</h2><p>Проверь выражения, затем передай смысл без текста.</p>${exercise(b.vocab)}<p lang="en">${escape(b.t[1])}</p><ol>${b.t[2].split('|').map(x=>'<li>'+escape(x)+'</li>').join('')}</ol>${notes(i,'talk','Мои опорные слова (от трёх слов)',s)}<label><input type="checkbox" data-work-oral="${oral}" ${get(s,oral)?'checked':''}> Я произнесла ответ и исправила одну фразу.</label></article>
      ${priorities(s)}<article class="card"><h2>Повторить после проверки</h2><div id="work-errors">${errors(b,s)}</div><a href="#/интервалы">Неправильные глаголы</a> · <a href="#/карта-фипи">Карта кодификатора</a> · <a href="#/неделя?id=w${i}">Прежние результаты</a></article>${window.OGE_CODIFIER_MAP.forWeek(i)}${window.OGE_COURSE_TIMER.page()}</section>`;
  }
  function repaint(b){const s=bridge().read();bridge().creditCourseWeek(b.i,steps(b.i,s));document.getElementById('work-progress').innerHTML=progress(b,s);document.getElementById('work-errors').innerHTML=errors(b,s)}
  function active(){const root=document.querySelector('[data-course-week]');return root?build(Number(root.dataset.courseWeek)):null}
  document.addEventListener('input',e=>{
    const el=e.target,k=el.dataset.workAnswer||el.dataset.workNote||el.dataset.workOral;
    if(!k)return;
    bridge().saveCourse(k,el.dataset.workOral?el.checked:el.value);
    if(el.dataset.workAnswer){const f=document.getElementById('feedback-'+k);if(f)f.textContent=''}
    const b=active();if(b)repaint(b)
  });
  document.addEventListener('click',e=>{
    const jump=e.target.closest('[data-work-jump]');if(jump){document.getElementById(jump.dataset.workJump)?.scrollIntoView();return}
    const el=e.target.closest('[data-work-check],[data-work-focus]');if(!el)return;
    if(el.dataset.workFocus){const input=document.getElementById(el.dataset.workFocus);const details=input?.closest('details');if(details)details.open=true;input?.focus();return}
    const b=active(),q=b?.items.find(q=>q.key===el.dataset.workCheck);if(!q)return;
    const a=document.getElementById(q.key).value,f=document.getElementById('feedback-'+q.key);
    if(!a.trim()){f.textContent='Сначала дай ответ.';return}
    const key=checkKey(q),prev=get(bridge().read(),key),correct=q.answer.split('|').some(ans=>normal(ans)===normal(a));
    const history=[...(prev?.history||[]),{answer:a,correct,at:new Date().toISOString()}];
    if(!bridge().saveCourse(key,{answer:a,correct,history},{type:'practice',data:{week:b.w.id,topic:b.t[0],items:[{id:q.key,domain:b.vocab.includes(q)?'Словарь':b.listening.includes(q)?'Аудирование':b.inquiry.includes(q)?'Чтение':'Грамматика',topic:b.tip.title,correct}]}})){f.textContent='Не удалось сохранить результат.';return}
    f.textContent=(correct?'Верно. ':'Исправь и попробуй ещё раз. Правильный ответ: '+q.answer.split('|')[0]+'. ')+q.explain;
    repaint(b);
  });
  window.addEventListener('oge-course-received',()=>{
    const b=active();if(!b)return;
    const s=bridge().read();
    for(const el of document.querySelectorAll('[data-work-answer],[data-work-note],[data-work-oral]')){
      if(el===document.activeElement)continue;
      const k=el.dataset.workAnswer||el.dataset.workNote||el.dataset.workOral;
      if(el.dataset.workOral)el.checked=!!get(s,k);else el.value=get(s,k)||'';
    }
    for(const q of b.items){
      const el=document.getElementById(q.key),f=document.getElementById('feedback-'+q.key),record=get(s,checkKey(q));
      if(el!==document.activeElement&&f)f.innerHTML=record&&record.answer===el.value?feedback(q,record.correct):'';
    }
    document.getElementById('work-progress').innerHTML=progress(b,s);
    document.getElementById('work-errors').innerHTML=errors(b,s);
  });
  window.addEventListener('oge-email35-updated',()=>{
    const b=active();if(b){repaint(b);return}
    const i=Number(new URLSearchParams(location.hash.split('?')[1]).get('week'))-1;
    if(i>=first&&i<=last&&bridge())bridge().creditCourseWeek(i,steps(i,bridge().read()));
  });
  window.OGE_COURSE_SCHEDULE={page:schedule,week,build,complete,steps,current};
})();
