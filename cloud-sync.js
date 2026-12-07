/* Синхронизация кабинета Кристины: прогресс и журнал ошибок.
   Секретные ключи и Telegram-токены не должны храниться в браузере.
   Синхронизация включается только после заполнения config.js. */
(()=>{'use strict';
const c=window.OGE_CONFIG?.cloud||{};
const enabled=Boolean(c.enabled&&/^https:\/\/[^/]+\.supabase\.co\/?$/.test(c.url||'')&&c.publishableKey);
let client=null,user=null,busy=false,errorText='',syncedAt='',syncTimer=null,pending=false,viewerCode='',verifiedDiagnosticAt='',lastVisitSync=0;
const status=()=>({enabled,connected:!!user,busy,email:user?.email||'',error:errorText,syncedAt,viewerCode,verifiedDiagnosticAt});
const emit=()=>window.dispatchEvent(new Event('oge-cloud-status'));
const bridge=()=>window.OGE_STATE_BRIDGE;
// Посещение фиксируется отдельным защищённым RPC только для авторизованного ученика.
// Открытие сайта не засчитывается как учебная работа.
async function markVisit(){
  if(!client||!user||busy||document.visibilityState==='hidden')return false;
  if(Date.now()-lastVisitSync<55*60*1000)return true;
  try{
    const {data,error}=await client.rpc('oge_mark_visit');
    if(error)throw error;
    if(data)lastVisitSync=Date.now();
    return !!data;
  }catch(e){console.warn('Не удалось отметить посещение в облаке:',e?.message||e);return false}
}

let checkNumber=0;
async function useSession(session){
  const next=session?.user||null;
  if(next&&user?.id===next.id)return;
  const check=++checkNumber;
  user=null;syncedAt='';verifiedDiagnosticAt='';viewerCode='';lastVisitSync=0;
  if(!next){errorText='';emit();return}
  try{
    // A connected device can only use the existing student's snapshot. Opening either
    // public view, or verifying an unrelated mailbox, must never upload local data.
    const {data,error}=await client.from('oge_student_state').select('snapshot->>studentId').eq('user_id',next.id).maybeSingle();
    if(error)throw error;
    if(data?.studentId!==window.OGE_CONFIG.student.id)throw Error('У этой почты нет сохранённого кабинета Кристины. Проверьте адрес аккаунта.');
    if(check!==checkNumber)return;
    user=next;errorText='';emit();schedule();
  }catch(e){if(check===checkNumber){errorText=e.message||'Не удалось проверить устройство';emit()}}
}
function init(){
  if(!enabled||client)return;
  try{
    client=window.supabase.createClient(c.url,c.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,flowType:'pkce',detectSessionInUrl:true,storageKey:'oge-student-auth-2027'}});
    client.auth.onAuthStateChange((_event,session)=>{setTimeout(()=>useSession(session),0)});
  }catch(e){errorText=e.message||'Нет связи с облаком';emit()}
  window.OGE_DEVICE_LINK.bind(client,false);
}
async function resume(){
  if(!client)return;
  if(user){schedule();return}
  try{
    const {data,error}=await client.auth.getSession();
    if(error)throw error;
    if(data.session)await useSession(data.session);
  }catch(e){errorText=e.message||'Нет связи с облаком';emit()}
}
async function currentSession(){
  if(!client||!user)throw Error('Подключи устройство в настройках.');
  const owner=user.id;
  const {data,error}=await client.auth.getSession();
  if(error)throw error;
  if(data.session?.user.id!==owner||user?.id!==owner)throw Error('Сеанс устройства изменился.');
  return data.session;
}
async function signOut(){if(!client)return;const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;await useSession(null)}
async function sync(){
  if(!client||!user||!bridge())return;
  if(busy){pending=true;return}
  busy=true;pending=false;emit();
  try{
    const owner=user.id;
    const backupKey='kristina-oge-2027-before-cloud-v6';
    if(!localStorage.getItem(backupKey)){
      const raw=localStorage.getItem(window.OGE_CONFIG.storageKey);
      if(raw)localStorage.setItem(backupKey,raw);
    }
    let merged=null;
    for(let attempt=0;attempt<4;attempt++){
      const {data:remote,error:readError}=await client.from('oge_student_state')
        .select('snapshot,updated_at').eq('user_id',owner).maybeSingle();
      if(readError)throw readError;
      if(user?.id!==owner)throw Error('Аккаунт изменился во время сохранения');
      const local=bridge().read(), studentId=window.OGE_CONFIG.student.id;
      if(local.studentId!==studentId||local.version!==1||!bridge().canSync())
        throw Error('Локальные данные требуют проверки совместимости');
      if(remote&&(remote.snapshot?.studentId!==studentId||remote.snapshot?.version!==1))
        throw Error('Облачная копия другой версии или другого ученика сохранена без изменений');
      if(!remote)throw Error('Существующая облачная копия недоступна. Ответы остаются в браузере.');
      const snapshot=bridge().merge(local,remote.snapshot);
      const stamp=new Date(Math.max(Date.now(),(Date.parse(remote?.updated_at)||0)+1)).toISOString();
      const table=client.from('oge_student_state');
      const write=await table.update({snapshot,updated_at:stamp}).eq('user_id',owner).eq('updated_at',remote.updated_at).select('updated_at').maybeSingle();
      if(write.error)throw write.error;
      if(!write.data)continue;
      if(user?.id!==owner)throw Error('Аккаунт изменился во время сохранения');
      merged=snapshot;
      bridge().apply(bridge().merge(bridge().read(),snapshot));
      break;
    }
    if(!merged)throw Error('Другое устройство одновременно обновило данные. Повтори синхронизацию.');
    const events=bridge().read().events||[];
    for(let i=0;i<events.length;i+=100){
      if(user?.id!==owner)throw Error('Устройство отключено во время сохранения');
      const rows=events.slice(i,i+100).filter(e=>e?.id&&e?.date&&e?.type).map(e=>({id:e.id,user_id:owner,date:e.date,type:e.type,payload:e}));
      if(!rows.length)continue;
      const {error}=await client.from('oge_report_events').upsert(rows,{onConflict:'id',ignoreDuplicates:true});
      if(error)throw error;
    }
    const {data:confirmed,error:confirmError}=await client.from('oge_student_state')
      .select('snapshot,updated_at').eq('user_id',owner).maybeSingle();
    if(confirmError)throw confirmError;
    if(user?.id!==owner)throw Error('Устройство отключено во время сохранения');
    if(!confirmed?.snapshot || confirmed.snapshot.studentId!==window.OGE_CONFIG.student.id)
      throw Error('Облачная запись не подтверждена');
    if(merged.diagnostic?.finishedAt && (confirmed.snapshot.diagnostic?.finishedAt!==merged.diagnostic.finishedAt || JSON.stringify(confirmed.snapshot.diagnostic?.result)!==JSON.stringify(merged.diagnostic.result)))
      throw Error('Результат диагностики в облаке не совпадает с результатом на сайте');
    verifiedDiagnosticAt=confirmed.snapshot.diagnostic?.finishedAt||'';
    errorText='';syncedAt=confirmed.updated_at||new Date().toISOString();emit();return true;
  }catch(e){errorText='Синхронизация не выполнена: '+(e?.message||'ошибка сети');emit();return false}
  finally{busy=false;emit();if(user&&!errorText)setTimeout(markVisit,0);if(pending){pending=false;schedule()}}
}
function schedule(){if(!enabled||!user)return;clearTimeout(syncTimer);syncTimer=setTimeout(sync,1500)}
window.addEventListener('oge-progress-saved',schedule);
window.addEventListener('online',resume);
window.addEventListener('pageshow',e=>{if(e.persisted)resume()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')resume()});
setInterval(()=>{if(document.visibilityState==='visible')markVisit()},20*60*1000);
async function claimStagedProgress(code){
  if(!client||!user)throw Error('Сначала войди в свой аккаунт');
  const cleaned=String(code||'').trim().toLowerCase();
  if(!/^[0-9a-f]{40}$/.test(cleaned))throw Error('Код переноса должен содержать 40 символов');
  // Одноразовый код проверяется и погашается на сервере; он НЕ хранится в файлах сайта.
  const {data,error}=await client.rpc('oge_claim_staged_progress',{p_code:cleaned});
  if(error)throw error;
  const ok=await sync();
  if(!ok)throw Error('Копия привязана к аккаунту, но синхронизация не подтверждена. Нажми «Синхронизировать» ещё раз.');
  return data;
}
async function createViewerCode(){
 if(!client||!user)throw Error('Сначала войди в аккаунт Кристины');
 await sync();
 if(errorText)throw Error(errorText);
 const {data,error}=await client.rpc('oge_create_view_code');
 if(error)throw error;
 viewerCode=data;emit();return data;
}
async function revokeViewers(){
 if(!client||!user)throw Error('Сначала войди в аккаунт');
 const {data,error}=await client.rpc('oge_revoke_viewers');
 if(error)throw error;viewerCode='';emit();return data;
}
async function journalList(){
 if(!client||!user)throw Error('Сначала войди в аккаунт Кристины');
 const {data,error}=await client.from('oge_journal_entries').select('entry_date,body,sentence_count,submitted_at,ai_feedback,updated_at')
 .eq('user_id',user.id).order('entry_date',{ascending:false}).limit(45);
 if(error)throw error;return data||[];
}
// Чтение для отдельной резервной копии дневника; без записи в облако.
async function journalExportAll(){
 if(!client||!user)throw Error('Сначала войди в аккаунт Кристины');
 const rows=[];const size=100;
 for(let offset=0;offset<100000;offset+=size){
  const {data,error}=await client.from('oge_journal_entries').select('entry_date,body,sentence_count,submitted_at,ai_feedback,updated_at').eq('user_id',user.id).order('entry_date',{ascending:true}).range(offset,offset+size-1);
  if(error)throw error;
  if(!Array.isArray(data))throw Error('Не удалось получить полный список дневника');
  rows.push(...data);if(data.length<size)return rows;
 }
 throw Error('Превышен безопасный предел выгрузки дневника');
}
async function journalSave(text,submit=false){
 if(!client||!user)throw Error('Сначала войди в аккаунт Кристины');
 const {data,error}=await client.rpc('oge_save_diary',{p_body:text,p_submit:!!submit});
 if(error)throw error;return data;
}
async function journalReview(){
 if(!client||!user)throw Error('Сначала войди в аккаунт Кристины');
 const {data,error}=await client.functions.invoke('kristina-oge-diary-review',{body:{review_today:true}});
 if(error)throw Error(data?.error||error.message||'Ошибка связи с функцией проверки');
 if(data?.error)throw Error(data.error);return data?.review;
}
async function journalTelegramTest(){
 if(!client||!user)throw Error('Сначала войди в аккаунт Кристины');
 const {data,error}=await client.functions.invoke('kristina-oge-diary-reminder',{body:{mode:'test'}});
 if(error)throw Error(data?.error||error.message||'Функция Telegram ещё не активирована');
 if(data?.error)throw Error(data.error);return data;
}
window.OGE_CLOUD={status,currentSession,signOut,sync,init,createViewerCode,revokeViewers,claimStagedProgress,journalList,journalExportAll,journalSave,journalReview,journalTelegramTest};
init();
})();
