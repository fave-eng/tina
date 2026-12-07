(() => {
  'use strict';
  const examples={
    be:'Yesterday we ___ at the library.|were',begin:'The play has already ___.|begun',break:'Yesterday I ___ my glasses.|broke',bring:'She has ___ her camera.|brought',buy:'Last week we ___ a map.|bought',catch:'We ___ the last bus yesterday.|caught',choose:'I have ___ a new topic.|chosen',come:'He ___ to the club last Friday.|came',cut:'Yesterday she ___ the paper into strips.|cut',do:'I have ___ my homework.|done',drink:'We ___ water after the race.|drank',drive:'My aunt ___ us home last night.|drove',eat:'They have already ___ lunch.|eaten',feel:'I ___ nervous before the interview yesterday.|felt',find:'I have ___ your keys.|found',fly:'We ___ over the lake last summer.|flew',forget:'I have ___ the address.|forgotten',get:'We ___ home at six yesterday.|got',give:'She ___ him a ticket last week.|gave',go:'We ___ to the theatre on Saturday.|went',grow:'The tree has ___ taller.|grown',have:'I ___ an interview yesterday.|had',hear:'We ___ a noise last night.|heard',hurt:'She ___ her knee in the race yesterday.|hurt',keep:'I have ___ every letter.|kept',know:'We have ___ him since May.|known',leave:'They ___ the building at noon yesterday.|left',lose:'She has ___ her ticket.|lost',make:'We ___ a cake yesterday.|made',meet:'We ___ at the club last month.|met',pay:'I have already ___ for the tickets.|paid',put:'I ___ my bag on the shelf yesterday.|put',read:'I have ___ this novel twice.|read',ride:'He ___ to school yesterday.|rode',run:'They ___ three miles last Sunday.|ran',say:'She ___ hello yesterday.|said',see:'I have never ___ a whale.|seen',send:'We ___ the invitation on Monday.|sent',sing:'They ___ at the concert last night.|sang',sit:'We ___ near the window yesterday.|sat',sleep:'I ___ well last night.|slept',speak:'I have ___ to the coach.|spoken',spend:'She ___ the weekend at home last week.|spent',swim:'They ___ across the lake yesterday.|swam',take:'We have ___ enough photos.|taken',teach:'She ___ us English last year.|taught',tell:'He ___ us about his trip yesterday.|told',think:'I ___ about your idea last night.|thought',understand:'I finally ___ the rule yesterday.|understood',wear:'He ___ a coat yesterday.|wore',win:'They have ___ the match.|won',write:'I have ___ three letters.|written',
    "beat":"Our team has ___ its own record.|beaten",
    "become":"She has ___ an excellent swimmer.|become",
    "bend":"Yesterday the wind ___ the young tree.|bent",
    "bet":"I ___ my friend a cup of tea yesterday that it would snow.|bet",
    "bite":"A mosquito ___ my arm last night.|bit",
    "blow":"The strong wind ___ the leaves away yesterday.|blew",
    "build":"They have ___ a footbridge across the stream.|built",
    "burn":"The toast ___ while I was answering the phone.|burnt",
    "burst":"The balloon ___ during the party yesterday.|burst",
    "cost":"The tickets ___ ten pounds each last year.|cost",
    "deal":"The teacher ___ with the problem yesterday.|dealt",
    "dig":"They ___ a hole for the new tree last Sunday.|dug",
    "draw":"I have ___ a map for our visitors.|drawn",
    "dream":"Last night I ___ about the ocean.|dreamt",
    "fall":"The leaves have ___ from the trees.|fallen",
    "feed":"We ___ the rabbits before school yesterday.|fed",
    "fight":"The two knights ___ in the legend.|fought",
    "fit":"The jacket ___ me perfectly last year.|fitted",
    "forbid":"The sign has always ___ swimming here.|forbidden",
    "forgive":"She ___ me for being late yesterday.|forgave",
    "freeze":"The lake ___ during the night.|froze",
    "hang":"We ___ the picture above the desk yesterday.|hung",
    "hide":"The cat has ___ under the bed.|hidden",
    "hit":"The ball ___ the wall a moment ago.|hit",
    "hold":"Our club ___ a meeting last Friday.|held",
    "lay":"She ___ the picnic blanket on the grass yesterday.|laid",
    "lead":"The guide ___ us to the harbour last night.|led",
    "learn":"We have ___ three new songs.|learnt",
    "lend":"My neighbour ___ me a bike yesterday.|lent",
    "let":"Our coach ___ us leave early yesterday.|let",
    "lie":"He ___ on the sofa for a while yesterday.|lay",
    "light":"We ___ the lantern before sunset yesterday.|lit",
    "mean":"I misunderstood what she ___ yesterday.|meant",
    "mistake":"I ___ his twin for him last week.|mistook",
    "ring":"The bell ___ at nine this morning.|rang",
    "rise":"The river has ___ after the heavy rain.|risen",
    "seek":"Yesterday the hikers ___ shelter in a barn.|sought",
    "sell":"Last month we ___ our old car.|sold",
    "set":"She ___ an alarm before going to bed last night.|set",
    "shake":"The friends ___ hands at the station yesterday.|shook",
    "shine":"The sun ___ all morning yesterday.|shone",
    "shoot":"They ___ a short film at our school last May.|shot",
    "show":"The guide has ___ us the oldest bridge.|shown",
    "shut":"I ___ the gate when I left yesterday.|shut",
    "sink":"The boat ___ near the shore long ago.|sank",
    "slide":"The notebook ___ off the desk a minute ago.|slid",
    "smell":"The bread ___ lovely when we opened the oven.|smelt",
    "spread":"The news ___ quickly through the town yesterday.|spread",
    "stand":"We ___ outside the theatre for an hour last night.|stood",
    "steal":"Someone has ___ my bicycle.|stolen",
    "stick":"The photo ___ to the wet page yesterday.|stuck",
    "sting":"A bee ___ my hand last summer.|stung",
    "strike":"The clock ___ twelve a moment ago.|struck",
    "swear":"Yesterday he ___ he had returned the library book.|swore",
    "sweep":"We ___ the classroom floor after the party.|swept",
    "swing":"The old gate ___ open in the wind yesterday.|swung",
    "tear":"I ___ my sleeve on a branch yesterday.|tore",
    "throw":"She ___ the ball across the court yesterday.|threw",
    "wake":"I ___ early on Monday.|woke",
    "weep":"The character ___ when her friend left.|wept",
    "withdraw":"Our team ___ from the tournament last week.|withdrew",
    "arise":"A question ___ during the meeting yesterday.|arose",
    "broadcast":"The station ___ the concert last Friday.|broadcast",
    "forecast":"Yesterday the weather service ___ heavy rain.|forecast",
    "prove":"The experiment has ___ our idea correct.|proved",
    "quit":"He ___ the band last month.|quit",
    "split":"We ___ the bill after lunch yesterday.|split"
  };
  const modes={repeat:'Интервальное повторение',learn:'Изучение',flash:'Карточки',gap:'Пропущенные формы',match:'Найди пару',translate:'Перевод',context:'Глагол в предложении',exam:'Практика ОГЭ',errors:'Мои ошибки',final:'Контроль'};
  const groups=['Все глаголы','Все формы совпадают','V2 = V3','V1 = V3','Чередование i–a–u','V3 на -en','Другие формы'];
  const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm=s=>s.trim().toLowerCase().replace(/[ё]/g,'е');
  const bridge=()=>window.OGE_STATE_BRIDGE, all=()=>window.OGE_PROGRAM.verbs;
  function group(v){
    const a=v.v1,b=v.v2.split('/')[0],c=v.v3.split('/')[0];
    if(a===b&&a===c)return 1;if(b===c)return 2;if(a===c)return 3;
    if(a.includes('i')&&b===a.replace('i','a')&&c===a.replace('i','u'))return 4;
    return c.endsWith('en')?5:6;
  }
  let mode,g,index,flipped,reverse,bag,round=[];
  const labKey=(m,id)=>'verb-lab:'+m+':'+id;
  const records=()=>bridge().read().course2027||{};
  const state=(m,id)=>records()[labKey(m,id)]?.value||{};
  function href(m,n=g){return '#/интервалы?mode='+m+'&group='+n}
  function draw(){
    if(mode==='repeat')return '<h2>Повторить сегодня</h2><p>Введи V2 и V3. Верные ответы возвращаются через 1, 3, 7 и 14 дней, ошибки — завтра.</p><div id="course-verbs"></div>';
    if(!bag.length)return '<p>Для этой группы сейчас нет карточек в выбранном режиме.</p>';
    const v=bag[index%bag.length],forms=[v.v1,v.v2,v.v3];
    const note='<p>'+E(modes[mode])+' · '+(index+1)+' из '+bag.length+'</p>';
    const next='<button class="btn btn-outline" data-vl="next">Дальше →</button>';
    if(mode==='learn')return note+'<h2>'+E(v.v1)+' · '+E(v.ru)+'</h2><p>'+forms.map((f,i)=>'V'+(i+1)+' <b>'+E(f)+'</b>').join(' &nbsp; ')+'</p><p>'+example(v)+'</p>'+(v.v1==='read'?'<p>У read написание трёх форм совпадает, но V1 звучит /riːd/, а V2 и V3 — /red/.</p>':'')+'<button class="btn btn-outline" data-vl="speak">Послушать формы</button> '+next;
    if(mode==='flash')return note+'<button class="flash-face" data-vl="flip">'+E(flipped?forms.join(' — '):v.ru)+'<small>'+(flipped?'Нажми, чтобы скрыть ответ':'Вспомни все три формы и переверни')+'</small></button>'+next;
    if(mode==='final'){
      const last=state('result','final');return '<h2>Контроль без подсказок</h2>'+(last.at?'<p>Последний результат: '+Number(last.count)+' из '+Number(last.total)+'.</p>':'')+'<p>Заполни все формы и проверь работу целиком.</p>'+round.map((r,i)=>'<label>'+E(r.ru)+' · '+E(r.v1)+' · '+(i%2?'V3':'V2')+' <input class="field" aria-label="Форма '+(i+1)+'" data-vl-final="'+i+'"></label>').join('')+'<button class="btn btn-primary" data-vl="finish">Завершить контроль</button><div role="status" id="vl-final-result"></div>';
    }
    if(mode==='match'){
      const sample=Array.from({length:Math.min(4,bag.length)},(_,k)=>bag[(index+k)%bag.length]),choices=[...sample].reverse();
      return note+'<h2>Подбери формы к значению</h2>'+sample.map(x=>'<label>'+E(x.ru)+' <select class="select" data-vl-match="'+E(x.id)+'"><option value="">Выбери цепочку</option>'+choices.map(c=>'<option value="'+E(c.id)+'">'+E([c.v1,c.v2,c.v3].join(' · '))+'</option>').join('')+'</select></label>').join('')+'<button class="btn btn-primary" data-vl="pairs">Проверить пары</button> '+next;
    }
    let prompt,answer;
    if(mode==='translate'){prompt=reverse?'Переведи на русский: '+v.v1:'Назови V1: '+v.ru;answer=reverse?v.ru:v.v1}
    else if(mode==='context'||mode==='exam'){const [q,a]=examples[v.v1].split('|');prompt=q+' ('+v.v1.toUpperCase()+')';answer=([v.v2,v.v3].find(forms=>forms.includes('/')&&forms.split('/').includes(a)&&v.v1!=='be'))||a}
    else{const slot=index%2?1:2;prompt=forms.map((f,i)=>i===slot?'___':f).join(' — ')+' · '+v.ru;answer=forms[slot]}
    const old=state(mode,v.id+(mode==='translate'&&reverse?'-ru':''));
    return note+(mode==='exam'?'<p>Учебное задание по формату 20–28. Прочитай контекст и образуй подходящую форму исходного глагола.</p>':'')+'<label><b>'+E(prompt)+'</b><input class="field" autocomplete="off" data-vl-answer="'+E(answer)+'" value="'+E(old.answer||'')+'"></label><button class="btn btn-primary" data-vl="check">Проверить</button> '+(mode==='translate'?'<button class="btn btn-outline" data-vl="direction">Сменить направление</button> ':'')+next;
  }
  function example(v){if(examples[v.v1]){const [q,a]=examples[v.v1].split('|');return E(q.replace('___',a))}return 'V2 употребляется для законченного действия в прошлом. Для Present Perfect после have или has нужна V3.'}
  function page(){
    const p=new URLSearchParams(location.hash.split('?')[1]);mode=p.get('mode');if(!Object.hasOwn(modes,mode||''))mode='repeat';
    g=Number(p.get('group'));if(!Number.isInteger(g)||g<0||g>=groups.length)g=0;
    const memory=records();bag=all().filter(v=>(!g||group(v)===g)&&(!['context','exam'].includes(mode)||examples[v.v1]));
    if(mode==='errors')bag=bag.filter(v=>memory['verb:'+v.id]?.value?.history?.at(-1)?.correct===false||memory[labKey('error',v.id)]?.value===true);
    index=bag.length?(state('position',mode+g).index||0)%bag.length:0;flipped=reverse=false;
    if(mode==='final')round=sample(bag);
    return '<section class="flash-area"><a href="#/практикум">← Самостоятельная практика</a><h1>Неправильные глаголы</h1><p>V1 — начальная форма, V2 — Past Simple, V3 — причастие после have или в пассиве.</p><nav class="row wrap">'+Object.entries(modes).map(([id,label])=>'<a class="btn '+(id===mode?'btn-primary':'btn-outline')+'" href="'+href(id)+'">'+E(label)+'</a>').join('')+'</nav>'+(mode==='repeat'?'':'<label>Группа форм <select class="select" data-vl-group>'+groups.map((x,i)=>'<option value="'+i+'" '+(g===i?'selected':'')+'>'+x+'</option>').join('')+'</select></label>')+'<div class="task-box" id="verb-lab-body">'+draw()+'</div><p id="vl-feedback" role="status"></p><a href="#/глаголы">Весь список по алфавиту и поиск</a></section>';
  }
  function sample(xs){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,6)}
  function grade(v,answer,ok,suffix=''){
    bridge().saveCourse(labKey(mode,v.id+suffix),{answer,correct:ok},{type:'verb',data:{topic:v.v1,items:[{id:v.id,domain:'Неправильные глаголы',topic:v.v1,correct:ok}]}});
    bridge().saveCourse(labKey('error',v.id),!ok);
  }
  document.addEventListener('change',e=>{if(e.target.matches('[data-vl-group]'))location.hash=href(mode,+e.target.value)});
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-vl]');if(!b)return;const action=b.dataset.vl,body=document.getElementById('verb-lab-body'),f=document.getElementById('vl-feedback'),v=bag[index];
    if(action==='speak'){if(!window.speechSynthesis){f.textContent='В этом браузере озвучка слов недоступна.';return}const voice=(speechSynthesis.getVoices?.()||[]).find(v=>v.voiceURI==='com.apple.voice.compact.en-GB.Daniel');if(!voice){f.textContent='Голос Daniel недоступен на этом устройстве.';return}const utter=new SpeechSynthesisUtterance([v.v1,v.v2,v.v3].join('. ').replaceAll('/',' or '));utter.lang='en-GB';utter.voice=voice;speechSynthesis.cancel();speechSynthesis.speak(utter);return}
    if(action==='finish'){const inputs=[...body.querySelectorAll('[data-vl-final]')];if(inputs.some(x=>!x.value.trim())){f.textContent='Заполни все формы перед проверкой.';return}
      let count=0;const lines=inputs.map((x,n)=>{const verb=round[n],a=verb[n%2?'v3':'v2'],ok=a.split('/').some(s=>norm(s)===norm(x.value));grade(verb,x.value,ok);count+=Number(ok);x.disabled=true;return verb.v1+' · '+(ok?'верно':x.value+' → '+a)});b.disabled=true;bridge().saveCourse(labKey('result','final'),{count,total:round.length,at:Date.now(),lines});f.textContent=count+' из '+round.length+'. '+lines.join(' · ');return}
    if(action==='pairs'){const selects=[...body.querySelectorAll('[data-vl-match]')];if(selects.some(x=>!x.value)){f.textContent='Подбери все пары.';return}let right=0;for(const x of selects){const verb=bag.find(v=>v.id===x.dataset.vlMatch),ok=x.value===verb.id;grade(verb,x.value,ok);right+=Number(ok);x.setAttribute('aria-invalid',String(!ok))}f.textContent='Совпало пар: '+right+' из '+selects.length+'.';return}
    if(action==='check'){const input=body.querySelector('[data-vl-answer]');if(!input.value.trim()){f.textContent='Введи ответ.';return}const a=input.dataset.vlAnswer,ok=a.split(/[,/]/).some(x=>norm(x)===norm(input.value))||norm(a)===norm(input.value);grade(v,input.value,ok,mode==='translate'&&reverse?'-ru':'');f.textContent=(ok?'Верно. ':'Исправь: '+a+'. ')+example(v);return}
    if(action==='flip')flipped=!flipped;if(action==='direction')reverse=!reverse;
    if(action==='next'){index=(index+1)%bag.length;bridge().saveCourse(labKey('position',mode+g),{index});flipped=false}
    f.textContent='';body.innerHTML=draw();
  });
  window.OGE_VERB_LAB={page};
})();
