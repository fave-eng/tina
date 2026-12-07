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
    return `<section><span class="eyebrow">ПОДГОТОВКА ДО 1 МАЯ</span><h1>План Кристины</h1><p>Две встречи по часу, два домашних задания и письмо каждую неделю. Выбери дату, чтобы открыть материалы и продолжить с сохранённого ответа.</p><div class="row wrap"><a class="btn btn-primary" href="${url(i)}">Открыть неделю · ${dates(i)}</a><a class="btn btn-outline" href="#/интервалы">Неправильные глаголы</a><a class="btn btn-outline" href="#/карта-фипи">Карта ФИПИ</a></div><p><a href="#/диагностика">Моя диагностика</a> · <a href="#/старый-план">Предыдущий план и результаты</a> · <a href="#/дневник">Дневник</a></p>${priorities(s)}<div class="grid g-2">${window.OGE_WORKSHOPS.map((t,n)=>{const j=n+first,count=steps(j,s).filter(Boolean).length;return `<a class="card study-link" href="${url(j)}"><span class="eyebrow">${dates(j)}</span><h2>${escape(t[0])}</h2><p>${escape(build(j).tip.title)}</p><span>${count?count+' из 4 шагов':'Открыть занятия'} →</span></a>`}).join('')}</div></section>`;
  }
  const names=['Занятие 1','Занятие 2','ДЗ 1','ДЗ 2'];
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
    const b=build(i),s=bridge().read(),[title,role,questions,transfer,rules,book]=b.t;
    const aprilInterview=i>=26?'<details><summary>Полная устная репетиция</summary><p>Для чтения вслух возьми научно-популярный текст задания 1 из официальной демоверсии. Подготовка — 1,5 минуты, чтение — до 2 минут.</p><p>Партнёр зачитывает три вопроса занятия выше и ещё три вопроса ниже. На каждый ответ — до 40 секунд.</p><ol start="4"><li>What did you do last week to prepare for a difficult task?</li><li>Who can you ask for help and why?</li><li>What would you like to change in your routine?</li></ol><p>Монолог: как проходит твой учебный день, что помогает справляться с нагрузкой, какой совет ты дала бы другу, как ты относишься к этому способу подготовки. Подготовка — 1,5 минуты. Говори связно до 2 минут, ориентир — 10–12 предложений.</p><a href="https://doc.fipi.ru/oge/demoversii-specifikacii-kodifikatory/2027/aya_9_2027.zip">ФИПИ, демоверсия 2027, устная часть и запись</a></details>':'';
    const exercise=qs=>qs.map(q=>question(q,s)).join('');
    const links=rules.split(' ').map(id=>{const topic=P.grammarGroups.flatMap(g=>g.topics).find(t=>t.id===id);return `<a class="btn btn-outline btn-sm" href="#/правило?id=${id}">${escape(topic.name||topic.title)}</a>`}).join(' ');
    const explain=b.dec?.grammar||b.tip.nuance, oral=noteKey(i,'oral');
    return `<section data-course-week="${i}"><a href="#/план">← Все недели</a><p class="eyebrow">${dates(i)} · ОГЭ-2027</p><h1>${escape(title)}</h1><div id="work-progress" class="row wrap">${progress(b,s)}</div><p class="small">Зачёт по новому маршруту складывается из четырёх шагов. Исправь проверяемые ответы, запиши опоры, выполни устную работу и сдай письмо недели. Ранее зачтённые занятия этой недели учитываются по порядку: грамматика, вторая встреча, самостоятельная практика. Две новые встречи и выполненный блок обоих ДЗ дают три единицы прежнего отчёта. Для зачёта недели по-прежнему нужно сданное письмо. <a href="#/неделя?id=w${i}">Результаты прежних занятий</a>.</p>
    <nav class="row wrap" aria-label="Разделы недели">${names.map((n,j)=>`<button class="btn btn-outline btn-sm" data-work-jump="work-part-${j}">${n}</button>`).join('')}</nav><article class="card" id="work-part-0"><h2>Занятие 1 · Grammar + exam skills</h2><p>5 минут — вспомни правило прошлой недели. 12 — разбери примеры. 15 — выполни преобразования. 18 — прочитай текст и проверь утверждения. 10 — объясни два решения преподавателю.</p><h3>${escape(b.tip.title)}</h3><p>${escape(explain)}</p><blockquote lang="en">${escape(b.tip.example)}</blockquote>${b.dec?`<p>${escape(b.dec.compare)}</p>`:''}<p>В подробной теме найди схему, сравни примеры и попробуй задания.</p>${links}${exercise(b.lesson)}<h3>Самостоятельная практика · чтение</h3><p lang="en">${escape(b.reading.text)}</p><p>Выбери или введи True, False либо Not stated. Отметь, какие слова доказывают ответ. Для Not stated назови деталь, о которой автор умолчал.</p>${exercise(b.inquiry)}</article>
    <article class="card" id="work-part-2"><h2>ДЗ 1 · преобразования и аудирование</h2><p>Выполни задания самостоятельно. После проверки произнеси исправленное предложение целиком.</p>${exercise(b.hw)}<h3>Пойми объявление на слух</h3><p>Прочитай вопросы. Послушай учебную запись с синтезированной английской речью дважды: сначала определи ситуацию, затем запиши детали.</p><audio controls preload="none" aria-label="Учебная запись недели" src="assets/course-audio/w${i}.m4a"></audio>${exercise(b.listening)}<details><summary>Текст записи для разбора</summary><p lang="en">${escape(b.listen.text)}</p></details>${notes(i,'evidence','Какая фраза помогла ответить? Запиши цитату или своё объяснение (от трёх слов).',s)}</article>
    <article class="card" id="work-part-1"><h2>Занятие 2 · Vocabulary + speaking</h2><p>5 минут — перескажи запись из ДЗ. 12 — разбери выражения. 13 — проверь словарь и составь примеры. 20 — разыграйте ситуацию и поменяйтесь ролями. 10 — повтори монолог после обратной связи.</p><dl>${b.words.map(x=>`<dt lang="en"><b>${escape(x.en)}</b></dt><dd>${escape(x.ru)}</dd>`).join('')}</dl>${exercise(b.vocab)}<h3>Разговор с партнёром</h3><p lang="en">${escape(role)}</p><ol>${questions.split('|').map(q=>'<li lang="en">'+escape(q)+'</li>').join('')}</ol><p>Дай полный ответ, добавь причину и пример. Затем задай партнёру свой вопрос. ${escape(transfer)}</p>${notes(i,'talk','Мои опорные слова и примеры (от трёх слов)',s)}<label><input type="checkbox" data-work-oral="${oral}" ${get(s,oral)?'checked':''}> Я произнесла ответы и повторила рассказ после самопроверки или обсуждения.</label>${aprilInterview}</article>
    <article class="card" id="work-part-3"><h2>ДЗ 2 · письмо и повторение</h2><p>Открой письмо от ${escape(window.OGE_EMAIL35_PROMPTS[i].friend)}. Дай отдельный содержательный ответ на каждый вопрос, проверь глаголы и посчитай слова. Цель — 100–120 слов.</p><a class="btn btn-primary" href="#/письмо?week=${i+1}">Письмо недели ${i+1}</a><p>На следующий день перескажи тему без текста. Запиши одну фразу, которую удалось улучшить после разбора.</p>${notes(i,'revision','Исправленная фраза или пример (от трёх слов)',s)}<p><a href="#/интервалы">Повторить неправильные глаголы</a></p></article>
    <article class="card"><h2>Мои ошибки этой недели</h2><div id="work-errors">${errors(b,s)}</div></article><details class="card"><summary>Материалы преподавателю и экзаменационные ориентиры</summary><p>${escape(book)} ${i<12?'Macmillan Exam Skills for Russia B1, справочник, Unit '+[1,2,4,7][i-8]+'.':''}</p><p>Задания на сайте авторские. Для пробника используй вариант и ключ одного издания. <a href="https://fipi.ru/oge/demoversii-specifikacii-kodifikatory">Демоверсия и критерии ФИПИ</a>.</p></details>${window.OGE_CODIFIER_MAP.forWeek(i)}${window.OGE_COURSE_TIMER.page()}<p><a href="#/карта-фипи">Карта кодификатора и проверенные экзаменационные правила</a></p>${i<last?`<a class="btn btn-outline" href="${url(i+1)}">Следующая неделя →</a>`:''}</section>`;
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
    if(el.dataset.workFocus){document.getElementById(el.dataset.workFocus)?.focus();return}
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
