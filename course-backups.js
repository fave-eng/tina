/* Личный архив для чтения. Отправка работ остаётся в редакторе кабинета. */
(() => {
  'use strict';
  const student=window.OGE_CONFIG.student.id;
  const key=kind=>student+'-restored-'+kind+'-v1';
  const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const read=kind=>JSON.parse(localStorage.getItem(key(kind))||'[]');
  const merge=(a,b)=>[...new Map([...a,...b].map(row=>[JSON.stringify(row),row])).values()];
  const put=(kind,rows)=>{localStorage.setItem(key(kind),JSON.stringify(merge(read(kind),rows)))};
  function download(kind,data){
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='kristina-'+kind+'-backup.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  function panel(){return '<article class="oge35-card"><h2>Резервная копия писем</h2><p>В файл входят черновики браузера и восстановленный архив. При входе добавляются письма, история и проверки из облака. Восстановленные версии доступны для чтения. Пустой черновик можно заполнить из копии.</p><button type="button" class="oge35-button" data-mail-backup>Скачать письма</button> <label class="oge35-button">Восстановить письма<input type="file" id="mail-restore" accept=".json,application/json" hidden></label><p role="status" id="mail-backup-status"></p>'+archiveView('mail')+'</article>'}
  function archiveView(kind){
    const rows=read(kind);
    if(!rows.length)return '';
    return '<details><summary>Восстановленные версии ('+rows.length+')</summary>'+rows.map(r=>{
      if(kind==='diary')return '<details><summary>'+safe(r.entry_date)+'</summary><p style="white-space:pre-wrap">'+safe(r.body)+'</p>'+(r.ai_feedback?'<p>Сохранённый разбор: '+safe(r.ai_feedback.overallRu||r.ai_feedback.correctedText)+'</p>':'')+'</details>';
      return '<details><summary>Неделя '+safe(r.week_no)+' · '+safe(({draft:'черновик',submission:'письмо',history:'история'})[r.kind])+'</summary><p style="white-space:pre-wrap">'+safe(r.letter_text??r.body)+'</p>'+(r.submitted_body&&r.submitted_body!==r.body?'<p>Отправленная версия</p><p style="white-space:pre-wrap">'+safe(r.submitted_body)+'</p>':'')+(r.grade?'<p>Сохранённая оценка: '+safe(r.grade.total)+' / 10</p><p>'+safe(r.grade.correctedEmail||'')+'</p>':'')+'</details>';
    }).join('')+'</details>';
  }
  function mailRows(data){
    if(data?.format!=='kristina-mail-backup'||data.version!==1||data.studentId!==student||!Array.isArray(data.entries))throw Error('Проверь файл резервной копии писем.');
    for(const r of data.entries){
      if(!r||!Number.isInteger(r.week_no)||r.week_no<1||r.week_no>29||!['submission','history','draft'].includes(r.kind)||typeof (r.kind==='history'?r.letter_text:r.body)!=='string')throw Error('Некорректная запись в копии.');
    }
    return data.entries;
  }
  document.addEventListener('click',async e=>{
    const b=e.target.closest('[data-mail-backup]');if(!b)return;
    b.disabled=true;const f=document.getElementById('mail-backup-status');
    try{
      const cloud=window.OGE_CLOUD?.status().connected;
      const entries=merge(read('mail'),await window.OGE_EMAIL35.backupRows(cloud));
      download('letters',{format:'kristina-mail-backup',version:1,studentId:student,exportedAt:new Date().toISOString(),includesCloud:!!cloud,entries});
      f.textContent=cloud?'Скачаны письма, черновики и история из облака.':'Скачаны локальные черновики и архив этого браузера.';
    }catch(err){f.textContent='Копия не создана: '+err.message}finally{b.disabled=false}
  });
  document.addEventListener('change',async e=>{
    if(e.target.id!=='mail-restore')return;
    const f=document.getElementById('mail-backup-status');
    try{
      const file=e.target.files[0];if(!file)return;
      const rows=mailRows(JSON.parse(await file.text()));
      put('mail',rows);
      window.OGE_EMAIL35.restoreDrafts(rows);
      window.OGE_EMAIL35.mount();
      document.getElementById('mail-backup-status').textContent='Восстановленные версии доступны в архиве писем.';
    }catch(err){f.textContent='Не удалось восстановить: '+err.message}finally{e.target.value=''}
  });
  window.OGE_PRIVATE_ARCHIVES={read,merge,put,panel,archiveView};
})();
