/* Тренировочный таймер доступен с 15 февраля 2027 по местной дате Екатеринбурга. */
(()=>{'use strict';
let deadline=0,interval=0;
const date=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Yekaterinburg',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const enabled=()=>date()>='2027-02-15';
const minutes=()=>date()>='2027-04-01'?[5,10,15,30]:date()>='2027-03-01'?[5,10,15]:[5,10];
function page(){return `<article class="card" style="margin-top:18px"><span class="eyebrow">ТРЕНИРОВКА СКОРОСТИ</span><h2>Таймер практики</h2><p>С 15 февраля — 5 или 10 минут, с марта добавляется 15 минут, с апреля — 30. Таймер добровольный, не отправляет работу и не прерывает занятие.</p><label for="course-timer-minutes">Время, минут</label><select class="select" id="course-timer-minutes" ${enabled()?'':'disabled'}>${minutes().map(n=>'<option value="'+n+'">'+n+'</option>').join('')}</select> <button class="btn btn-outline" type="button" data-course-timer="start" ${enabled()?'':'disabled'}>Запустить</button> <button class="btn btn-outline" type="button" data-course-timer="stop" ${enabled()?'':'disabled'}>Остановить</button><p id="course-timer-display" role="status">${enabled()?'Выбери время и нажми «Запустить».':'Откроется 15 февраля 2027 года.'}</p></article>`}
function tick(){let el=document.getElementById('course-timer-display');if(!el){clearInterval(interval);interval=0;deadline=0;return}let n=Math.max(0,Math.ceil((deadline-Date.now())/1000));el.textContent=n?`Осталось ${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`:'Время вышло. Проверь работу в своём темпе.';if(!n){clearInterval(interval);interval=0;deadline=0}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-course-timer]');if(!b)return;e.preventDefault();if(!enabled())return;clearInterval(interval);interval=0;deadline=0;const el=document.getElementById('course-timer-display');if(b.dataset.courseTimer==='stop'){if(el)el.textContent='Таймер остановлен.';return}let n=Number(document.getElementById('course-timer-minutes')?.value);if(!minutes().includes(n))return;deadline=Date.now()+n*60000;tick();interval=setInterval(tick,1000)});
window.OGE_COURSE_TIMER={page};
})();
