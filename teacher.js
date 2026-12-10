(() => {
  'use strict';
  const course=window.OGE_COURSE_SCHEDULE, data=window.OGE_CLASS_DATA, exam=window.OGE_CLASS_EXAM;
  const sel=document.getElementById('week'), nav=document.getElementById('lesson-nav'), root=document.getElementById('materials');
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm=s=>s.trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[,.!?]/g,'').replace(/\s+/g,' ');
  const date=d=>new Intl.DateTimeFormat('ru',{day:'numeric',month:'long',timeZone:'UTC'}).format(d);
  const lessonURL=(w,p,s=0)=>'?week='+w+'&lesson='+(p+1)+'&step='+s;
  let week,part,stage,book,units,record,prefix,workshop,archive;
  const progress=window.OGE_TEACHER_PROGRESS;
  const murphy=window.OGE_STATIVE_WORKSHOP;
  const options=(correct,values,shift)=>{const a=[...new Set([correct,...values])];const k=(shift%Math.max(1,a.length-1))+1;return a.slice(k).concat(a.slice(0,k))};
  const text=(q,a,why)=>({q,a,why});
  const pick=(q,a,opts,why)=>({q,a,opts,why});
  const fromBank=q=>({q:q.question,a:q.answer,opts:q.options,why:q.explain});
  const oral=(q,criteria)=>({q,criteria});
  const audio=(src,label)=>'<audio controls preload="none" aria-label="'+esc(label)+'" src="'+esc(src)+'"></audio>';
  function examPlayer(group,i,label) {
    const line=group==='written'?exam.spokenTexts[i]:exam.survey[i].replace('his/her','his or her');
    return window.OGE_DANIEL.control(line)+'<details><summary>Оригинальная запись ФИПИ</summary>'+audio('assets/exam-2027/'+group+(i+1)+'.m4a',label)+'</details>';
  }
  const source=(year,label)=>'<a href="'+exam.source(year)+'" target="_blank" rel="noopener">ФИПИ · '+year+' · '+esc(label)+'</a>';
  function loadRecord(){try{return JSON.parse(localStorage.getItem(prefix))||{}}catch{return {}}}
  function save(){try{localStorage.setItem(prefix,JSON.stringify(record))}catch{document.getElementById('room-status').textContent='Браузер не смог сохранить работу на этом устройстве.'}}
  function lex(words,reverse){
    return words.map(([en,ru,example],n)=>reverse?text('Закрой словарь. Как в карточке было по-английски «'+ru+'»?',en==='belong to'?'belong to|belong':en,example):pick(en,ru,options(ru,words.map(w=>w[1]),n),example));
  }
  const section=(name,minutes,instruction,items,lead='')=>({name,minutes,instruction,items,lead});
  function listening(b){
    if([8,11,17,25].includes(week)){
      const ix=([8,11,17,25].indexOf(week)+part)%4,[q,opts,k,why]=exam.listening[ix];
      return {html:examPlayer('written',ix,'Фрагмент '+(ix+1))+source(2027,'письменная часть, задание '+(ix+1)),items:[pick(q,opts[k],opts,why)]};
    }
    return {html:window.OGE_DANIEL.control(b.listen.text)+'<details><summary>Транскрипт после прослушивания</summary><p lang="en">'+esc(b.listen.text)+'</p></details>',items:b.listening.map(fromBank)};
  }
  function build(){
    const b=book, m=data.lessons[week-8], words=data.words(week,part), listen=listening(b);
    const contrast=data.contrast[week-8].map(([q,a,d,why],n)=>pick(q,a,(week+n)%2?[a,d]:[d,a],why));
    const [situation,qs,extension]=b.t.slice(1,4), prompts=qs.split('|');
    const order={q:'Собери реплику. Повторное нажатие на собранное слово вернёт его вниз.',a:part?m[6]:m[1],tiles:true,why:part?'Сверь порядок слов в вопросе со второй репликой диалога.':m[3]};
    const talk=oral(situation+' '+prompts.join(' '),['Ответила по ситуации и на каждый вопрос','Добавила причину или пример','Использовала два выражения урока']);
    const listeningTask=section('Услышь деталь',8,'Прочитайте вопросы. Послушайте один раз для общего смысла, второй — для деталей. После выбора назовите слова, по которым решили.',listen.items,listen.html);
    const year=data.readingWeeks[week];
    if(!part&&year){
      const r=window.OGE_OFFICIAL_READING[year],choices=['1 · True','2 · False','3 · Not stated'];
      return [
        section('Вспомни и примени',7,'Объясните выбор формы, затем составьте собственный пример с одним словом урока.',[...contrast,order]),
        section('Чтение ФИПИ',23,'Прочитайте весь текст. Для каждого утверждения выберите цифру. Найдите предложение-доказательство или объясните, каких сведений не хватает.',r.questions.map((q,i)=>pick((13+i)+'. '+q,choices[r.answers[i]-1],choices,exam.evidence[year][i])),source(year,'письменная часть, задания 13–19')+'<h3 lang="en">'+esc(r.title)+'</h3>'+r.text.map(p=>'<p lang="en">'+esc(p)+'</p>').join('')),
        listeningTask,section('Объясни решение',10,'Сначала объясните одно решение по чтению по-английски, затем перенесите грамматику в собственный рассказ.',[oral('Which detail in the text helped you change or confirm an answer?',['Назвала деталь из текста','Объяснила, какой вывод сделала']),talk])
      ];
    }
    if(!part)return [
      section('Узнай значение',4,'Соотнесите английские слова и значения. Затем произнесите каждое слово во фразе.',lex(words,false)),
      section('Выбери форму',6,'Прочитайте ситуацию целиком. Перед проверкой назовите сигнал, который влияет на форму.',contrast),
      section('Собери предложение',5,'Нажимайте на слова в нужном порядке и прочитайте результат вслух.',[order]),
      section('Исправь ошибку',6,'Перепишите всё предложение, сохранив смысл и исправив грамматическую ошибку.',[text(m[2],m[1],m[3])]),
      listeningTask,
      section('Реши без подсказки',9,'Запишите недостающую форму или ответ самостоятельно. После проверки объясните одно решение партнёру.',week===8?[text('But not everyone ___ the history of the Bolshoi Theatre. (KNOW)','knows','ФИПИ, демоверсия 2027, задание 22. Everyone согласуется с глаголом в единственном числе. Know обозначает знание.'),text('This bag ___ (belong) to my sister.','belongs','Belong to описывает принадлежность. После this bag нужна форма belongs.'),text('I ___ (think) about your suggestion right now. Use the continuous form.','am thinking','Здесь think about обозначает текущий процесс обдумывания.')]:b.lesson.slice(2).map(q=>q.question.includes('___')?text(q.question,q.answer,q.explain):fromBank(q))),
      section('Используй в речи',10,'Разыграйте ситуацию. Во второй попытке поменяйте одну деталь и расскажите без чтения.',[talk])
    ];
    const questionIndex=(week-8)%exam.survey.length;
    const dialogue='<blockquote lang="en">A: '+esc(m[5])+'<br>B: '+esc(m[6])+'<br>A: '+esc(m[7])+'</blockquote>';
    return [
      section('Устный опрос',5,'Сначала закройте английские слова и назовите их по переводу. Затем приведите свой пример.',lex(week===8?data.stative:data.words(week,0),true)),
      section('Слово в контексте',6,'Прочитайте пример и восстановите выражение из урока.',words.map(([en,ru,ex])=>text('Подсказка: '+ru+'. '+(ex.toLowerCase().includes(en.toLowerCase())?ex.replace(new RegExp(en,'i'),'___'):'Назовите выражение в словарной форме.'),en,ex))),
      listeningTask,
      section('Собери вопрос',5,'Прочитайте обмен репликами. Закройте образец и восстановите вопрос собеседника.',[order],'<details><summary>Образец диалога</summary>'+dialogue+'</details>'),
      section('Ответь на слух',7,'Включите реплику электронного помощника. Ответьте полным предложением до открытия текста. Преподаватель отмечает, насколько ответ соответствует вопросу.',[oral('Дайте свой ответ вслух.',['Поняла, какую информацию спросили','Ответила на все части вопроса'])],examPlayer('oral',questionIndex,'Вопрос электронного помощника')+'<details><summary>Сверить услышанный вопрос</summary>'+esc(exam.survey[questionIndex])+'</details>'+source(2027,'устная часть, задание 2')),
      section('Ролевая игра',9,'Распределите роли. Ответьте друг другу, уточните одну деталь и договоритесь о результате.',[talk],dialogue),
      section('Вторая попытка',8,'Перейдите от реплик к связному высказыванию. Учитель выберет одну фразу для улучшения, затем послушает повторный ответ.',[oral(extension+' '+prompts.join(' '),['Связала вступление, детали и вывод','Добавила свой пример','Исправила фразу после обратной связи'])])
    ];
  }
  function oralRehearsal(){
    const passage='Bicycles or bikes are an important means of transportation in many parts of the world. The first bicycles turned up in Europe in the first half of the 19th century but the word “bicycle” only appeared later, in 1868. There are more bicycles in the world than cars. A lot of people have realized that cycling is an easy way to get around and a great way to cut down on pollution. More and more cities have special places where people can borrow a bike and ride around the city. Over the past few years, a bicycle infrastructure has been created in Moscow. Cycling in the centre of Moscow in summer is one of the most pleasant and quickest ways of seeing the city.';
    return '<details><summary>Полная устная репетиция ФИПИ · три задания</summary><h3>1 · Чтение вслух</h3><p>Подготовка 1,5 минуты. Чтение до 2 минут.</p><blockquote lang="en">'+passage+'</blockquote><h3>2 · Телефонный опрос</h3><p>Включайте вопросы по очереди. Дайте до 40 секунд на каждый ответ.</p>'+exam.survey.map((q,n)=>examPlayer('oral',n,'Реплика '+(n+1))+'<details><summary>Текст вопроса '+(n+1)+'</summary>'+esc(q)+'</details>').join('')+'<h3>3 · Монолог о школе</h3><p>Подготовка 1,5 минуты. Говорите до 2 минут, ориентир 10–12 предложений.</p><ul lang="en"><li>what your typical school day is like</li><li>what your favourite subject is, and why</li><li>what you like most about your school</li><li>what your attitude to your school life is</li></ul>'+source(2027,'устная часть, с. 4–5 и скрипт опроса')+'</details>';
  }
  const pack = (w,k) => window.OGE_DECEMBER_STUDIO[(w-8)*2+k];
  const title = (w,k) => w===8&&k===1?murphy.title:(pack(w,k)?.title || data.lessons[w-8][k?4:0]);
  const when = w => {
    const start=Date.UTC(2026,11,7+(w-8)*7);
    const end=Math.min(start+6*86400000,Date.UTC(2027,4,1));
    return date(start)+' – '+date(end);
  };
  function weekCards(w) {
    return '<article class="plan-week" id="week-'+w+'"><header><span>'+when(w)+'</span><h3 lang="en">'+esc(window.OGE_WORKSHOPS[w-8][0])+'</h3></header><div class="meeting-pair">'+[0,1].map(k=>
      '<div class="meeting-entry"><a class="meeting-card part-'+k+'" href="'+lessonURL(w,k)+'"><small>Урок '+(k+1)+' · 60 мин</small><strong>'+esc(title(w,k))+'</strong><span>'+(k?'Лексика и говорение':'Грамматика и экзамен')+' <b aria-hidden="true">↗</b></span></a>'+progress.mark(w,k)+'</div>').join('')+'</div></article>';
  }
  function overview(selected) {
    const months=new Map();
    for(let w=8;w<=28;w++){
      const key=new Intl.DateTimeFormat('ru',{month:'long',year:'numeric',timeZone:'UTC'}).format(Date.UTC(2026,11,7+(w-8)*7));
      if(!months.has(key))months.set(key,[]);
      months.get(key).push(w);
    }
    const w=selected||course.current();
    document.getElementById('student-view').href='./#/курс-неделя?week='+w;
    sel.value=String(selected||'all');
    nav.innerHTML='<header class="plan-cover"><div class="plan-meta">ОГЭ по английскому · 2026 / 27</div><h1>'+(selected?'Два урока недели':'План всех уроков')+'</h1><p>'+(selected?when(w):'7 декабря — 1 мая · 21 неделя · 42 встречи по 60 минут')+'</p></header>';
    root.innerHTML=progress.panel()+(selected?weekCards(w)+'<p class="room-actions"><a href="teacher.html">Открыть весь план →</a></p>':
      '<nav class="month-links" aria-label="Месяцы">'+Array.from(months,([k,weeks])=>'<a href="#month-'+weeks[0]+'">'+esc(k.split(' ')[0])+'</a>').join('')+'</nav>'+
      Array.from(months,([k,weeks])=>'<section class="plan-month" id="month-'+weeks[0]+'"><h2>'+esc(k)+'</h2>'+weeks.map(weekCards).join('')+'</section>').join(''));
  }
  function studioGuide(d){
    return '<section class="source-studio"><p class="time-note">Цель встречи</p><h3>'+esc(d.goal)+'</h3><p class="book-line"><b>Macmillan A2</b> · '+esc(d.book)+' · Teacher’s Book, с. '+esc(d.pages)+'</p><h3>Ситуация урока</h3><p>'+esc(d.scene)+'</p><div class="board-models">'+d.board.map(([label,model,why])=>'<div><small>'+esc(label)+'</small><strong lang="en">'+esc(model)+'</strong><p>'+esc(why)+'</p></div>').join('')+'</div><details><summary>Как провести этот разбор</summary><p>'+esc(d.coach)+'</p><p><b>К концу урока.</b> '+esc(d.exit)+'</p></details><p><b>Экзаменационная опора.</b> '+esc(d.exam)+'</p></section>';
  }
  function intro(){
    const b=book,m=data.lessons[week-8], words=data.words(week,part);
    const rules=window.OGE_PROGRAM.grammarGroups.flatMap(g=>g.topics);
    const detail=b.t[4].split(' ').map(id=>rules.find(t=>t.id===id)).map(t=>window.OGE_PROGRAM.rules[t?.title]).filter(Boolean).slice(0,2);
    const notes=part?'<h3>Как построить ответ</h3><p>Ответьте прямо на вопрос. Добавьте конкретную деталь, затем поясните её. Если собеседник спросил <i>why</i>, проверьте, услышал ли он причину.</p><blockquote lang="en">A: '+esc(m[5])+'<br>B: '+esc(m[6])+'<br>A: '+esc(m[7])+'</blockquote>':'<h3>'+esc(b.tip.title)+'</h3><p>'+esc(b.dec?.grammar||b.tip.nuance)+'</p><blockquote lang="en">'+esc(b.tip.example)+'</blockquote>'+detail.map(x=>'<p><b>'+esc(x.form)+'</b><br>'+esc(x.explain)+' <i>'+esc(x.question||x.positive)+'</i></p>').join('');
    let examNote;
    if(!part&&data.readingWeeks[week])examNote='В заданиях 13–19 выберите 2, если в тексте есть противоречие. Если факт нельзя ни подтвердить, ни опровергнуть, выберите 3. В бланке нужна одна цифра.';
    else if(part)examNote='В задании 2 устной части нужно ответить на шесть вопросов электронного помощника. В демоверсии на каждый ответ отведено 40 секунд. Сейчас отрабатывайте точность и полноту ответа.';
    else if([20,21].includes(week))examNote='В заданиях 29–34 нужно образовать однокоренное слово. Определите его часть речи по позиции, затем проверьте написание. В ключах демоверсии встречаются, например, information и harmless.';
    else if(week===23)examNote='В заданиях 6–11 по аудированию впишите не больше одного слова из записи, без артикля. Числа в этих заданиях записывают словами.';
    else if(week===25)examNote='В задании 35 дайте содержательный ответ на каждый из трёх вопросов, в том числе на why. Проверьте обращение, завершающую фразу и подпись.';
    else examNote='В заданиях 20–28 нужно записать форму слова, которая подходит к контексту. В бланке № 1 ответ записывается без пробелов и знаков препинания. На уроке предложения пишем с обычными пробелами.';
    return '<article class="lesson-sheet"><p class="time-note">Разбор · 12 минут</p><h2>'+(part?'Речевая модель':'Грамматическая мастерская')+'</h2>'+(pack(week,part)?studioGuide(pack(week,part)):'')+notes+
      '<h3>Разберём на примере</h3><blockquote lang="en">'+esc(m[1])+'</blockquote><p>'+esc(m[3])+'</p>'+
      (week===8?'<p><b>Уже проходили.</b> Спросите глаголы состояния без опоры. Сравните <i>I think it is right</i> (мнение) и <i>I am thinking about it</i> (обдумываю сейчас), <i>I have a bike</i> (владею) и <i>I am having lunch</i> (обедаю).</p>':'')+
      '<aside class="exam-aside"><strong>Что важно на ОГЭ</strong><p>'+examNote+'</p>'+source(2027,part?'устная часть, задание 2':'письменная часть, инструкции и ключи')+'</aside>'+
      '<h3>Слова этой встречи</h3><div class="deck-grid">'+words.map(([en,ru,ex])=>'<div><strong lang="en">'+esc(en)+'</strong> — '+esc(ru)+'<em lang="en">'+esc(ex)+'</em>'+window.OGE_DANIEL.control(en+'. '+ex,'Послушать')+'</div>').join('')+'</div>'+
      (part?oralRehearsal():'')+'<details><summary>Домашнее задание и полное письмо недели</summary><p>После первой встречи — преобразования и аудирование. После второй — ответ на три вопроса и повторение лексики.</p><h3>'+esc(window.OGE_EMAIL35_PROMPTS[week].subject)+'</h3>'+window.OGE_EMAIL35_PROMPTS[week].paragraphs.map(x=>'<p lang="en">'+esc(x)+'</p>').join('')+'<p>Write 100–120 words. Remember the rules of email writing.</p><a href="./#/курс-неделя?week='+week+'">Домашняя работа Кристины</a></details>'+
      '<details><summary>Материалы для пробника · Басова и Трубанёва</summary><p>ОГЭ-2027, 20 вариантов. Откройте в своём экземпляре вариант 1, страницу 11, и выберите «Аудиозаписи к разделу Аудирование / Вариант 1.mp3». Запись воспроизводится с вашего устройства. Задания 1–4 проверяют детали: возраст, выбранный подарок, место и общий язык собеседников.</p><label>Запись варианта 1 <input type="file" accept="audio/*" data-book-recording></label><audio controls data-book-audio hidden></audio><details><summary>Сверить с ключом сборника</summary><p>С. 282, вариант 1. Задания 1–4: 2, 3, 3, 1. Для разбора вернитесь к реплике, где собеседник делает окончательный выбор.</p></details><p>Для устного монолога о спорте — вариант 2, задание 3, с. 173. Обсудите популярность спорта, доступные площадки, своё занятие и отношение к спорту.</p></details>'+
      '<details><summary>Подготовка преподавателя и источники</summary><p>'+esc(b.t[5])+'</p><p>Для устной работы откройте один экран на двоих. Разбор и ключи можно раскрывать после попытки. Ответы класса сохраняются в этом браузере преподавателя.</p></details></article>';
  }
  function item(q,n){
    const id=stage+'-'+n,v=record[id]||{}, checked=v.checked===true, correct=checked&&v.ok;
    let control='';
    if(q.criteria){
      control='<textarea aria-label="Опоры или комментарий учителя" data-note="'+id+'" placeholder="Опоры или комментарий учителя">'+esc(v.note)+'</textarea>'+q.criteria.map((c,i)=>'<label><input type="checkbox" data-rubric="'+id+'" data-n="'+i+'" '+(v.rubric?.includes(i)?'checked':'')+'> '+esc(c)+'</label>').join('');
    }else{
      if(q.tiles){
        const original=q.a.replace(/[,.!?]/g,'').split(' '), arrangement=original.map((_,i)=>i).reverse();
        const used=v.tiles||[];
        const tile=(i,on)=>'<button type="button" data-tile="'+id+'" data-i="'+i+'" data-on="'+on+'">'+esc(original[i])+'</button>';
        control='<div class="word-tiles tiles-output">'+used.map(i=>tile(i,1)).join('')+'</div><div class="word-tiles">'+arrangement.filter(i=>!used.includes(i)).map(i=>tile(i,0)).join('')+'</div>';
      }else if(q.opts){control='<select aria-label="Ответ '+(n+1)+'" data-response="'+id+'"><option value="">Выберите ответ</option>'+q.opts.map(o=>'<option '+(v.answer===o?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select>'}
      else{control='<input aria-label="Ответ '+(n+1)+'" autocomplete="off" data-response="'+id+'" value="'+esc(v.answer)+'">'}
      control+=' <button type="button" data-check="'+id+'">Проверить</button><span aria-live="polite" class="response '+(correct?'good':'retry')+'">'+(checked?(correct?'Верно. '+esc(q.why):'Попробуйте ещё раз. '+esc(q.why)):'')+'</span>';
    }
    return '<fieldset data-item="'+id+'"><legend>'+esc(q.q)+'</legend>'+control+'</fieldset>';
  }
  function render(){
    const p=new URLSearchParams(location.search), num=Number(p.get('week'));week=Number.isInteger(num)&&num>=8&&num<=28?num:course.current();
    if(!['1','2'].includes(p.get('lesson'))){overview(num>=8&&num<=28&&Number.isInteger(num)?num:null);return}
    part=Number(p.get('lesson')==='2');book=course.build(week);
    archive=week===8&&part===1&&p.get('edition')==='club';
    workshop=week===8&&part===1&&!archive;
    prefix='oge-teacher-workbook-v1:w'+week+':'+part+(workshop?':stative':'');record=loadRecord();units=workshop?murphy.build({text,pick,oral,section,examPlayer}):build();
    const d=pack(week,part);
    if(d&&!workshop){const unit=units[d.stage-1];unit.lead+='<aside class="book-line"><b>Практика по теме Macmillan A2.</b> '+esc(d.task)+'</aside>';unit.items.push(...d.items.map(args=>text(...args)))}
    const extra=murphy.extraPractice[(week-8)*2+part];
    if(extra&&d){
      const [reference,prompt,answer,why]=extra,unit=units[d.stage-1];
      unit.items.push(text('Murphy · '+prompt,answer,why));
      unit.lead+='<p><b>Дополнительная задача на перенос.</b> '+esc(reference)+'</p>';
    }
    stage=Math.min(units.length,Math.max(0,Number.parseInt(p.get('step'),10)||0));sel.value=week;
    document.getElementById('student-view').href='./#/курс-неделя?week='+week;
    nav.innerHTML='<a class="week-back" href="?week='+week+'">← Оба урока недели</a><div class="lesson-tabs">'+['Грамматика и экзамен','Лексика и говорение'].map((n,k)=>'<a '+(part===k?'aria-current="page"':'')+' href="'+lessonURL(week,k)+'">'+'Урок '+(k+1)+' · '+esc(title(week,k))+'</a>').join('')+'</div><div class="lesson-hero"><p>'+esc(book.t[0])+' · 60 минут</p><h1>'+esc(archive?pack(week,part).title:title(week,part))+'</h1><p>'+units.length+' заданий · объяснение, практика и обратная связь</p></div><nav class="exercise-nav" aria-label="Этапы урока">'+['Разбор',...units.map(u=>u.name)].map((n,k)=>'<button '+(k===stage?'aria-current="step"':'')+' data-stage="'+k+'">'+(k?k+'. ':'')+esc(n)+'</button>').join('')+'</nav>';
    nav.insertAdjacentHTML('beforeend',progress.mark(week,part));
    const u=units[stage-1];
    const outline='<details class="lesson-sheet lesson-outline"><summary>Весь урок по минутам · 60 мин</summary><ol><li><button data-stage="0">Разбор и примеры</button><span>12 мин</span></li>'+units.map((u,n)=>'<li><button data-stage="'+(n+1)+'">'+esc(u.name)+'</button><span>'+u.minutes+' мин</span></li>').join('')+'</ol></details>';
    root.innerHTML=(stage?'<article class="lesson-sheet"><p class="time-note">Задание '+stage+' из '+units.length+' · '+u.minutes+' мин</p><h2>'+esc(u.name)+'</h2><p>'+esc(u.instruction)+'</p>'+u.lead+u.items.map(item).join('')+(u.items.some(q=>q.a)?'<details><summary>Ключи и пояснения преподавателю</summary>'+u.items.filter(q=>q.a).map(q=>'<p><b>'+esc(q.a.split('|').join(' / '))+'</b> · '+esc(q.why)+'</p>').join('')+'</details>':'')+'</article>':(workshop?murphy.intro():intro()+murphy.sources(week,part))+outline)+
      '<div class="room-actions">'+(stage?'<button data-stage="'+(stage-1)+'">← Назад</button>':'<span></span>')+(stage<units.length?'<button class="room-primary" data-stage="'+(stage+1)+'">'+(stage?'Следующее задание':'Начать практику')+' →</button>':((part===0||week<28)?'<a class="room-primary" href="'+lessonURL(part===0?week:week+1,part===0?1:0)+'">Следующий урок →</a>':'<a href="teacher.html">К плану курса</a>'))+'</div>'+(stage===units.length?'<p><a href="./#/курс-неделя?week='+week+'">Домашняя работа этой недели</a></p>':'')+'<p role="status" id="room-status"></p>'+(stage?'<details class="lesson-sheet"><summary>Таймер упражнения</summary>'+window.OGE_COURSE_TIMER.page()+'</details>':'');
    if(workshop||archive)root.insertAdjacentHTML('beforeend','<p><a href="'+lessonURL(8,1)+(archive?'':'&edition=club')+'">'+(archive?'Вернуться к уроку о глаголах состояния':'Предыдущий сценарий «После школы» и сохранённые ответы')+'</a></p>');
  }
  function go(w,p,s){window.OGE_DANIEL.stop();history.pushState(null,'',lessonURL(w,p,s)+(archive?'&edition=club':''));render();root.scrollIntoView({block:'start'})}
  sel.add(new Option('Весь курс','all'));
  for(const [n,t] of window.OGE_WORKSHOPS.entries()){const d=Date.UTC(2026,11,7+7*n);sel.add(new Option(date(d)+' – '+date(Math.min(d+6*86400000,Date.UTC(2027,4,1)))+' · '+t[0],n+8))}
  sel.addEventListener('change',()=>{window.OGE_DANIEL.stop();history.pushState(null,'',sel.value==='all'?'teacher.html':'?week='+sel.value);render();window.scrollTo(0,0)});window.addEventListener('popstate',render);
  window.addEventListener('storage',event=>{
    if(event.key!==null&&!event.key.startsWith(progress.prefix))return;
    const panel=root.querySelector('.teacher-progress');if(panel)panel.outerHTML=progress.panel();
    document.querySelectorAll('[data-held-week]').forEach(box=>{box.checked=progress.held(+box.dataset.heldWeek,+box.dataset.heldPart)});
  });
  let bookAudioUrl='';
  document.addEventListener('change',e=>{
    const box=e.target;
    if(box.matches('[data-held-week]')){
      try{progress.set(+box.dataset.heldWeek,+box.dataset.heldPart,box.checked);
        const panel=root.querySelector('.teacher-progress');if(panel)panel.outerHTML=progress.panel();
      }catch{box.checked=!box.checked;window.alert('Не удалось сохранить отметку в этом браузере.')}
      return;
    }
    if(!e.target.matches('[data-book-recording]')||!e.target.files[0])return;
    if(bookAudioUrl)URL.revokeObjectURL(bookAudioUrl);
    bookAudioUrl=URL.createObjectURL(e.target.files[0]);const player=root.querySelector('[data-book-audio]');player.src=bookAudioUrl;player.hidden=false;
  });
  document.addEventListener('input',e=>{
    const el=e.target,id=el.dataset.response||el.dataset.note||el.dataset.rubric;if(!id)return;
    const v=record[id]||={};
    if(el.dataset.note)v.note=el.value;
    else if(el.dataset.rubric){const n=Number(el.dataset.n);v.rubric=[...(v.rubric||[]).filter(k=>k!==n),...(el.checked?[n]:[])]}
    else{v.answer=el.value;v.checked=false;el.closest('fieldset').querySelector('.response').textContent=''}
    save();
  });
  document.addEventListener('click',e=>{
    const btn=e.target.closest('button');if(!btn)return;
    if(btn.dataset.stage!==undefined){go(week,part,Number(btn.dataset.stage));return}
    const id=btn.dataset.tile||btn.dataset.check;if(!id)return;
    const n=Number(id.split('-')[1]),q=units[stage-1].items[n],v=record[id]||={};
    if(btn.dataset.tile){const i=Number(btn.dataset.i);v.tiles=btn.dataset.on==='1'?(v.tiles||[]).filter(k=>k!==i):[...(v.tiles||[]),i];v.answer=v.tiles.map(k=>q.a.replace(/[,.!?]/g,'').split(' ')[k]).join(' ');v.checked=false}
    else{if(!v.answer?.trim()){btn.closest('fieldset').querySelector('.response').textContent='Сначала дайте ответ.';return}v.checked=true;v.ok=q.a.split('|').some(a=>norm(a)===norm(v.answer))}
    save();const field=btn.closest('fieldset');field.outerHTML=item(q,n);
  });
  render();
})();
