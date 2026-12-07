/* Новый курс: отдельные записи внутри существующего снимка прогресса. */
(()=>{'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=k=>window.OGE_STATE_BRIDGE?.read()?.course2027?.[k]?.value;
const put=(k,v,event)=>window.OGE_STATE_BRIDGE?.saveCourse(k,v,event);
const norm=s=>String(s||'').trim().toLowerCase().replace(/’/g,"'").replace(/\s+/g,' ');
const questions=[
 ['g1','She usually ___ (walk) to school.','walks','После she в Present Simple добавляем -s.'],
 ['g2','Look! They ___ (play) football.','are playing','Сейчас: are + форма на -ing.'],
 ['g3','He ___ (not / like) coffee.','does not like|doesn\'t like','После doesn’t — начальная форма глагола.'],
 ['g4','I ___ (study) for a test this week.','am studying','Временная ситуация: am + studying.'],
 ['h1','My brother often ___ (watch) films in English.','watches','После he/she/it у watch добавляется -es.'],
 ['h2','We ___ (do) our homework right now.','are doing','Right now: are + doing.'],
 ['h3','___ she usually ___ (go) by bus? Впиши оба слова через пробел.','does go','Does + подлежащее + начальная форма.'],
 ['h4','Listen! Someone ___ (sing).','is singing','Someone — единственное число: is singing.'],
 ['r1','Mia usually goes to school on foot.','true','Usually walks означает обычно ходит пешком.'],
 ['r2','Mia’s school is far from her home.','not stated','Расстояние в тексте не указано.'],
 ['r3','Mia is going to school by bus this week.','true','В тексте: she is taking the bus this week.']
];
function drawVerb(){let box=document.getElementById('course-verbs');if(!box)return;const all=window.OGE_PROGRAM?.verbs||[],now=Date.now();const records=window.OGE_STATE_BRIDGE.read().course2027||{};let v=all.filter(x=>records['verb:'+x.id]?.value.due<=now).sort((a,b)=>records['verb:'+a.id].value.due-records['verb:'+b.id].value.due)[0]||all.find(x=>!records['verb:'+x.id]);if(!v){box.innerHTML='<p>На сегодня повторение завершено.</p>';return}box.innerHTML=`<p><strong>${E(v.v1)}</strong> — ${E(v.ru)}</p><div class="row wrap"><label>Past Simple <input class="field" id="course-v2" autocomplete="off"></label><label>Past Participle <input class="field" id="course-v3" autocomplete="off"></label></div><button class="btn btn-primary" data-course-verb="${E(v.id)}">Проверить</button><p id="course-verb-feedback" role="status"></p>`}
function mount(){drawVerb()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-course-verb],[data-course-next]');if(!b)return;e.preventDefault();if(b.dataset.courseNext){drawVerb();return}let v=window.OGE_PROGRAM.verbs.find(x=>x.id===b.dataset.courseVerb),a=document.getElementById('course-v2').value,c=document.getElementById('course-v3').value,f=document.getElementById('course-verb-feedback');if(!a.trim()||!c.trim()){f.textContent='Введи обе формы.';return}const matches=(x,valid)=>valid.split('/').some(y=>norm(y)===norm(x));let ok=matches(a,v.v2)&&matches(c,v.v3),prev=read('verb:'+v.id)||{},step=ok?Math.min((prev.step||0)+1,4):0,days=ok?[1,3,7,14][step-1]:1;if(!put('verb:'+v.id,{step,due:Date.now()+days*86400000,history:[...(prev.history||[]),{at:new Date().toISOString(),answer:a+' / '+c,correct:ok}]},{type:'verb',data:{topic:v.v1,items:[{id:v.id,domain:'Неправильные глаголы',topic:v.v1,correct:ok}]}})){f.textContent='Не удалось сохранить повторение.';return}b.disabled=true;f.textContent=(ok?'Верно! ':'Правильные формы: '+v.v1+' — '+v.v2+' — '+v.v3+'. ')+`Следующий повтор через ${days} дн.`;let next=document.createElement('button');next.className='btn btn-outline';next.dataset.courseNext='1';next.textContent='Следующий глагол';f.after(next)});
window.OGE_COURSE2027={questions,mount,page:()=>window.OGE_COURSE_SCHEDULE.page()};
})();
