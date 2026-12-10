const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
global.window=global;
global.document={addEventListener(){}};
global.addEventListener=()=>{};
global.OGE_STATE_BRIDGE={read:()=>({})};
for(const file of ['daniel','data/program','data/diagnostic','data/lessons','data/expanded-content','data/personalized-study','data/email35-prompts','course-topics','course-schedule','course-december','course-2027','course-timer','course-map'])require('../'+file+'.js');
let total=0;
const topics=new Set(OGE_PROGRAM.grammarGroups.flatMap(g=>g.topics.map(t=>t.id)));
const codes=new Set(OGE_CODIFIER_MAP.entries.map(row=>row[0]));
assert.equal(codes.size,133);
for(const [code,,i,,link] of OGE_CODIFIER_MAP.entries){
 assert.ok(i>=8&&i<=28,code);
 if(link.startsWith('#/правило'))assert.ok(topics.has(link.split('=')[1]),code);
}
for(let i=8;i<=28;i++){
 const b=OGE_COURSE_SCHEDULE.build(i),html=OGE_COURSE_SCHEDULE.week(i),s={course2027:{}};
 const keys=new Set(b.items.map(q=>q.key));
 assert.equal(keys.size,b.items.length);
 assert.equal((html.match(/id="work-part-[0-3]"/g)||[]).length,4);
 assert.ok(html.includes('#/письмо?week='+(i+1)));
 assert.ok(html.includes(OGE_DANIEL.control(b.listen.text)));
 assert.ok(!html.includes('assets/course-audio/'));
 assert.ok(b.words.length>=6&&b.listening.length===3&&b.inquiry.length===3&&b.hw.length>=4);
 for(const q of b.items){
   assert.ok(q.answer&&q.question&&q.explain);
   if(q.options){assert.ok(q.options.includes(q.answer));assert.equal(new Set(q.options).size,q.options.length)}
   s.course2027[q.key]={value:q.answer.split('|')[0]};
   s.course2027[q.checked||'checked:'+q.key]={value:{answer:q.answer.split('|')[0],correct:true}};
 }
 total+=b.items.length;
 const k='work:w'+i+':';
 for(const note of ['evidence','revision'])s.course2027[k+note]={value:'Three sample words'};
 const talk=i===8?'note:speaking':i<12?'dec-note:dec'+(i-7):k+'talk';
 s.course2027[talk]={value:'Three sample words'};
 s.course2027[k+'oral']={value:true};
 global.OGE_EMAIL35={isWeekSubmitted:()=>false};
 assert.equal(OGE_COURSE_SCHEDULE.complete(i,s),false);
 global.OGE_EMAIL35.isWeekSubmitted=wid=>wid==='w'+i;
 assert.equal(OGE_COURSE_SCHEDULE.complete(i,s),true);
 s.course2027[b.lesson[0].key]={value:'edited'};
 assert.equal(OGE_COURSE_SCHEDULE.complete(i,s),false);
}
const code=fs.readFileSync('course-timer.js','utf8');
function clock(iso){
 let ms=Date.parse(iso),listener,tick;
 class D extends Date{constructor(...args){super(...(args.length?args:[ms]))}static now(){return ms}}
 const fields={'course-timer-display':{textContent:''},'course-timer-minutes':{value:'5'}};
 const ctx={window:{},document:{addEventListener:(_,fn)=>listener=fn,getElementById:id=>fields[id]},Date:D,Intl,clearInterval(){},setInterval(fn){tick=fn;return 1}};
 vm.runInNewContext(code,ctx);
 return {page:ctx.window.OGE_COURSE_TIMER.page,click(action){listener({target:{closest:()=>({dataset:{courseTimer:action}})},preventDefault(){}})},advance(n){ms+=n;tick()},display:fields['course-timer-display']};
}
assert.match(clock('2027-02-14T18:59:59Z').page(),/disabled/);
const timer=clock('2027-02-14T19:00:00Z');assert.doesNotMatch(timer.page(),/disabled|value="15"/);
timer.click('start');assert.match(timer.display.textContent,/5:00/);timer.advance(299000);assert.match(timer.display.textContent,/0:01/);
timer.advance(1000);assert.match(timer.display.textContent,/Время вышло/);
assert.match(clock('2027-03-01T00:00:00Z').page(),/value="15"/);
assert.match(clock('2027-04-01T00:00:00Z').page(),/value="30"/);
console.log('PASS: 21 weeks, '+total+' answer checks, all codifier links, old/new credit and staged timer');
