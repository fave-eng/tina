(() => {
  'use strict';
  const sets={
    order:['Word Order','Собери предложение из слов.',[
      ['Обычное расписание','She walks to school every day','В утвердительной фразе сначала подлежащее и сказуемое.'],
      ['Поставь наречие частотности','We often play tennis after school','Often стоит перед смысловым глаголом.'],
      ['Вопрос с be','Is your brother at home','В вопросе be стоит перед подлежащим.'],
      ['Отрицание о прошлом','They did not visit the museum','После did not нужен инфинитив без to.'],
      ['Косвенный вопрос','I wonder where she lives','В косвенном вопросе порядок слов прямой.']]],
    sounds:['Произношение','Прочитай слово вслух, затем выбери звук. После проверки повтори пример в предложении.',[
      ['Каким звуком оканчивается walks?','/s/','После глухого /k/ окончание звучит как /s/. She walks to school.','/z/','/ɪz/'],
      ['Каким звуком оканчивается plays?','/z/','После гласного окончание звучит как /z/. He plays the drums.','/s/','/ɪz/'],
      ['Какое окончание у watches?','/ɪz/','После /tʃ/ нужен дополнительный слог. She watches the birds.','/z/','/s/'],
      ['Как звучит -ed в watched?','/t/','После глухого /tʃ/ окончание произносим /t/. We watched a film.','/d/','/ɪd/'],
      ['Как звучит -ed в needed?','/ɪd/','После /d/ появляется дополнительный слог. We needed more time.','/t/','/d/']]],
    answergrid:['Бланк ответов № 1','Учебная тренировка записи. Впиши ответ в виде, указанном в инструкции ФИПИ. Источник — письменная демоверсия 2027, с. 20.',[
      ['Задание 5. Перенеси последовательность 3, 2, 6, 1, 4.','32614','Запиши цифры в нужном порядке без разделителей.'],
      ['Задание 7. Запиши число 12 английским словом.','twelve','В кратком ответе на аудирование число пишется словом.'],
      ['Задание 13. Утверждение соответствует тексту. Запиши одну цифру.','1','В задании 13 True соответствует цифре 1.'],
      ['Задание 21. Перенеси most famous в бланк.','mostfamous','В бланке № 1 словосочетание пишется без пробела.'],
      ['Задание 27. Перенеси was designed в бланк.','wasdesigned','Форму пассива в бланке № 1 записывают слитно.']]],
    question:['Question Builder','Впиши вопросительное слово или сочетание.',[
      ['___ do you get to school? — By bus.','how','Спрашиваем о способе.'],['___ does it take? — Ten minutes.','how long','Нужна длительность.'],['___ do you practise? — Twice a week.','how often','Нужна частота.'],['___ bicycle is this? — It is mine.','whose','Нужна принадлежность.'],['___ did you choose it? — Because it was cheaper.','why','Нужна причина.']]],
    formation:['Word Formation','Преобразуй слово в скобках.',[
      ['She is a talented ___ (MUSIC).','musician','Нужно название человека.'],['Thank you for the ___ (INVITE).','invitation','После the нужно существительное.'],['I felt ___ (HELP) because I could do nothing.','helpless','Суффикс -less означает отсутствие.'],['The decision was made ___ (CARE), after a long discussion.','carefully','Наречие описывает способ действия.'],['It was ___ (POSSIBLE) to cross the flooded bridge.','impossible','Для отрицания перед p используется im-.']]],
    tense:['Tense Trainer','Прочитай контекст и запиши форму.',[
      ['She usually ___ (walk) to school.','walks','Usually и привычка: Present Simple.'],['Listen! Someone ___ (knock) at the door.','is knocking','Слышно действие сейчас.'],['We ___ (meet) him last Saturday.','met','Завершённое время last Saturday: V2.'],['I ___ (know) Olga since 2020 and we are still friends.','have known','Состояние началось в прошлом и продолжается.'],['By the time I arrived, the film ___ already ___ (begin). Впиши два пропущенных слова.','had begun','Ранее другого события в прошлом: had + V3.']]],
    preps:['Prepositions','Вставь один предлог.',[
      ['We leave ___ Monday.','on','Дни недели — on.'],['The lesson starts ___ noon.','at','Точка во времени — at.'],['She lives ___ a small town.','in','В городе — in.'],['We walked ___ the bridge from one riverbank to the other.','across','Движение поперёк — across.'],['He is interested ___ science.','in','Устойчивое сочетание interested in.']]],
    numbers:['Numbers & Dates','Прослушай учебную запись. Введи только запрошенную деталь.',[
      ['Время начала цифрами в формате 9:00.','9:15|09:15','A quarter past nine — 9:15.'],['Цена в фунтах, цифрами.','13','Thirteen — 13, ударение на последнем слоге.'],['День и месяц, например 5 April.','21 March|21st March','The twenty-first of March — 21 марта.'],['Год постройки цифрами.','1984','Nineteen eighty-four — 1984.'],['Количество студентов английским словом.','thirty','Thirty — тридцать. Не перепутай с thirteen.']]],
    spelling:['Spelling & Dictation','Прослушай слово и запиши его полностью.',[
      ['День недели','Wednesday','В Wednesday есть немая d.'],['Окружающая среда','environment','Разбери написание environ + ment.'],['Необходимый','necessary','Одна c и две s.'],['Жильё','accommodation','В accommodation удваиваются c и m.'],['Месяц','February','Обрати внимание на первую r.']]],
    phrasal:['Phrasal Verbs','Закончи предложение частицей или предлогом.',[
      ['Please turn ___ the light. It is too bright.','off','Turn off — выключать.'],['I am looking ___ my keys. Have you seen them?','for','Look for — искать.'],['Our neighbour looks ___ our dog when we travel.','after','Look after — присматривать.'],['We had to put ___ the trip until June.','off','Put off — отложить.'],['She gave ___ smoking last year.','up','Give up — отказаться, бросить.']]],
    synonyms:['Synonyms & Paraphrasing','Выбери фразу, которая сохраняет смысл.',[
      ['Visitors enter free of charge.','They pay nothing.','Free of charge означает бесплатно.','They must book early.','They pay a small fee.'],['The coach put off the match.','The match will take place later.','Postpone означает перенести на более позднее время.','The match has finished.','The match started earlier.'],['I hardly ever go there.','I rarely go there.','Hardly ever означает почти никогда.','I always go there.','I often go there.'],['The museum was established in 1900.','It was founded in 1900.','Establish и found могут обозначать основание учреждения.','It closed in 1900.','It was moved in 1900.'],['She made up her mind.','She decided.','Make up your mind означает принять решение.','She forgot.','She apologised.']]]
  };
  const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm=s=>s.trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
  const db=()=>window.OGE_STATE_BRIDGE;
  let active=null;
  function save(id,next,event){return db().saveCourse(id,next,event)}
  function get(id){return db().read().course2027?.[id]?.value||{}}
  function draw(row,n){
    const [q,answer,why,...opts]=row,id='practice-room:'+active.id+':'+n,v=get(id);
    let input;
    if(active.id==='order'){
      const words=answer.split(' '),used=v.tiles||[];
      const tile=(i,on)=>'<button class="btn btn-outline btn-sm" data-pr-tile="'+n+'" data-i="'+i+'" data-on="'+on+'">'+E(words[i])+'</button>';
      input='<div aria-label="Твой ответ">'+used.map(i=>tile(i,1)).join(' ')+'</div><div aria-label="Доступные слова">'+words.map((_,j)=>words.length-1-j).filter(j=>!used.includes(j)).map(i=>tile(i,0)).join(' ')+'</div>';
    }else if(opts.length){
      const choices=[...opts];choices.splice((n+1)%(opts.length+1),0,answer);
      input='<select aria-label="Ответ '+(n+1)+'" class="select" data-pr-input="'+n+'"><option value="">Выбери ответ</option>'+choices.map(x=>'<option '+(x===v.answer?'selected':'')+'>'+E(x)+'</option>').join('')+'</select>';
    }else input='<input aria-label="Ответ '+(n+1)+'" class="field" data-pr-input="'+n+'" value="'+E(v.answer)+'" autocomplete="off">';
    const recording=(active.id==='numbers'?['The class starts at a quarter past nine.','The ticket costs thirteen pounds.','The festival begins on the twenty-first of March.','The building opened in nineteen eighty-four.','There are thirty students.']:['Wednesday','environment','necessary','accommodation','February'])[n];
    const sound=['numbers','spelling'].includes(active.id)?window.OGE_DANIEL.control(recording)+'<details><summary>Текст для диктовки с преподавателем</summary><p lang="en">'+E(recording)+'</p></details>':active.id==='audio'?window.OGE_DANIEL.control(window.OGE_CLASS_EXAM.spokenTexts[n])+'<details><summary>Оригинальная запись ФИПИ</summary><audio controls preload="none" src="assets/exam-2027/written'+(n+1)+'.m4a"></audio></details>':'';
    return '<div class="task-box" data-pr-box="'+n+'"><strong>'+(active.year?n+13:n+1)+'. '+E(q)+'</strong>'+sound+'<div>'+input+' <button class="btn btn-outline btn-sm" data-pr-check="'+n+'">Проверить</button></div><p role="status">'+(v.checked?(v.correct?'Верно. ':'Пока неверно. ')+E(why):'')+'</p></div>';
  }
  function page(route,yr,set){
    const exams=window.OGE_CLASS_EXAM;
    if(route==='демоверсия'){
      const year=Number(yr)||2027, selected=window.OGE_OFFICIAL_READING[year]?year:2027,r=window.OGE_OFFICIAL_READING[selected],choices=['1 · True','2 · False','3 · Not stated'];
      active={id:'reading'+selected,year:selected,rows:r.questions.map((q,n)=>{const ans=choices[r.answers[n]-1];return [q,ans,exams.evidence[selected][n],...choices.filter(x=>x!==ans)]})};
      return '<section class="card"><h1>Чтение ФИПИ · задания 13–19</h1><p>Открытые демонстрационные варианты. Прочитай весь текст, выбери цифру и найди доказательство. Для Not stated определи, какие сведения отсутствуют.</p><nav class="row wrap">'+Object.keys(window.OGE_OFFICIAL_READING).map(y=>'<a class="btn btn-outline" href="#/демоверсия?year='+y+'">'+y+'</a>').join('')+'</nav><h2>'+E(r.title)+'</h2>'+r.text.map(p=>'<p lang="en">'+E(p)+'</p>').join('')+active.rows.map(draw).join('')+'<a href="'+exams.source(selected)+'">ФИПИ · демоверсия и официальные ключи '+selected+'</a></section>';
    }
    if(set==='audio'){
      active={id:'audio',rows:exams.listening.map(([q,opts,k,why])=>[q,opts[k],why,...opts.filter((_,i)=>i!==k)])};
      return '<section class="card"><a href="#/практикум">← Все тренажёры</a><h1>Аудирование · демоверсия 2027</h1><p>Задания 1–4. Прослушай каждую запись дважды.</p>'+active.rows.map(draw).join('')+'<a href="'+exams.source(2027)+'">Оригинальный комплект ФИПИ</a></section>';
    }
    if(!Object.hasOwn(sets,set||'')){active=null;return '<section><h1>Самостоятельная практика</h1><div class="grid g-2">'+Object.entries(sets).map(([id,[title,tip]])=>'<a class="card study-link" href="#/практикум?set='+id+'"><h2>'+E(title)+'</h2><p>'+E(tip)+'</p></a>').join('')+'<a class="card" href="#/практикум?set=audio">Аудирование ФИПИ · 4 оригинальные записи</a><a class="card" href="#/демоверсия">Чтение ФИПИ · 4 демоверсии</a><a class="card" href="#/интервалы">Irregular Verbs</a></div></section>'}
    const [title,tip,rows]=sets[set];active={id:set,rows};return '<section class="card"><a href="#/практикум">← Все тренажёры</a><h1>'+E(title)+'</h1><p>'+E(tip)+'</p>'+rows.map(draw).join('')+(set==='sounds'?'<p><a href="#/говорение">Записать и послушать свою речь</a></p>':set==='answergrid'?'<p><a href="'+exams.source(2027)+'">ФИПИ · правила записи и эталонные ответы</a></p>':'')+'</section>';
  }
  document.addEventListener('input',e=>{const n=e.target.dataset.prInput;if(n===undefined||!active)return;const id='practice-room:'+active.id+':'+n;save(id,{...get(id),answer:e.target.value,checked:false});e.target.closest('[data-pr-box]').querySelector('[role=status]').textContent=''});
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-pr-tile],[data-pr-check]');if(!b||!active)return;
    const n=+(b.dataset.prTile??b.dataset.prCheck),[q,answer]=active.rows[n],id='practice-room:'+active.id+':'+n,v=get(id);
    if(b.dataset.prTile!==undefined){const i=+b.dataset.i;v.tiles=b.dataset.on==='1'?(v.tiles||[]).filter(j=>j!==i):[...(v.tiles||[]),i];v.answer=v.tiles.map(k=>answer.split(' ')[k]).join(' ');v.checked=false;save(id,v)}
    else{if(!v.answer?.trim()){b.closest('[data-pr-box]').querySelector('[role=status]').textContent='Сначала дай ответ.';return}v.correct=answer.split('|').some(x=>norm(x)===norm(v.answer));v.checked=true;v.attempts=(v.attempts||0)+1;save(id,v,{type:'practice',data:{topic:q,items:[{id,topic:q,domain:active.year?'Чтение':sets[active.id]?.[0]||'Аудирование',correct:v.correct}]}})}
    b.closest('[data-pr-box]').outerHTML=draw(active.rows[n],n);
  });
  window.OGE_PRACTICE_ROOM={page};
})();
