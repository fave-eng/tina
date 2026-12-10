(() => {
  'use strict';
  const prefix='oge-teacher-held-v1:';
  const weeks=Array.from({length:21},(_,n)=>n+8);
  const month=w=>new Intl.DateTimeFormat('ru',{month:'long',timeZone:'UTC'}).format(Date.UTC(2026,11,7+(w-8)*7));
  const monthNames=[...new Set(weeks.map(month))];
  function held(w,k){
    const confirmed=w===8&&k===0;
    try{
      const value=localStorage.getItem(prefix+w+':'+k);
      return value===null?confirmed:value==='1';
    }catch{return confirmed}
  }
  function stats(list){
    const total=list.length*2;
    const done=list.reduce((n,w)=>n+Number(held(w,0))+Number(held(w,1)),0);
    return {done,total,left:total-done,percent:new Intl.NumberFormat('ru',{maximumFractionDigits:1}).format((total-done)*100/total)};
  }
  function cell(label,list){
    const {left,total,percent}=stats(list);
    return '<div class="progress-cell"><span>'+label+'</span><strong>'+percent+' %</strong><small>Осталось '+left+' из '+total+'</small><progress max="'+total+'" value="'+left+'" aria-label="'+label+': осталось '+percent+' процентов"></progress></div>';
  }
  function panel(){
    return '<section class="teacher-progress" aria-label="Сколько осталось пройти"><h2>Сколько осталось пройти</h2><div class="progress-grid">'+cell('Весь курс',weeks)+monthNames.map(m=>cell(m,weeks.filter(w=>month(w)===m))).join('')+'</div><small>Считаются проведённые встречи по 60 минут. Обе встречи относятся к месяцу начала недели. Отметки хранятся в этом браузере учителя.</small></section>';
  }
  function mark(w,k){
    return '<label class="held-control"><input type="checkbox" data-held-week="'+w+'" data-held-part="'+k+'" '+(held(w,k)?'checked':'')+'> Урок проведён</label>';
  }
  function set(w,k,value){
    localStorage.setItem(prefix+w+':'+k,value?'1':'0');
  }
  window.OGE_TEACHER_PROGRESS={panel,mark,set,held,prefix};
})();
