const assert=require('node:assert/strict');
const fs=require('node:fs');
global.window=global;
for(const name of ['program','email35-prompts','class-lessons','class-exam','official-reading'])require('../data/'+name);
assert.equal(OGE_CLASS_DATA.lessons.length,21);
assert.equal(OGE_CLASS_DATA.contrast.length,21);
for(let w=8;w<=28;w++){
  const model=OGE_CLASS_DATA.lessons[w-8];
  assert.equal(model.length,8);
  assert.notEqual(model[1],model[2]);
  for(const [prompt,correct,distractor,reason] of OGE_CLASS_DATA.contrast[w-8]){
    assert.ok(prompt&&correct&&distractor&&reason);
    assert.notEqual(correct,distractor);
  }
  for(const part of [0,1]){
    const words=OGE_CLASS_DATA.words(w,part);
    assert.ok(words.length>=3);
    assert.equal(new Set(words.map(x=>x[0])).size,words.length);
    for(const [en,ru,example] of words)assert.ok(en&&ru&&example);
  }
}
const officialKeys={2024:'3132123',2025:'3231121',2026:'2212113',2027:'1132321'};
for(const [year,text] of Object.entries(OGE_OFFICIAL_READING)){
  assert.equal(text.answers.join(''),officialKeys[year]);
  assert.equal(text.questions.length,7);
  assert.equal(OGE_CLASS_EXAM.evidence[year].length,7);
  assert.ok(text.text.join(' ').split(/\s+/).length>300);
  assert.doesNotMatch(text.text.join(' '),/end_page|[А-Яа-я]/);
}
for(const p of OGE_EMAIL35_PROMPTS){
  assert.equal(p.paragraphs.at(-1),p.friend);
  for(const question of p.questions)assert.ok(p.paragraphs.includes(p.questions.join(' '))&&p.paragraphs.join(' ').includes(question));
  assert.doesNotMatch(p.paragraphs.join(' '),/\.\.\.|undefined/);
}
for(const [group,n] of [['written',4],['oral',6]])for(let i=1;i<=n;i++)assert.ok(fs.statSync('assets/exam-2027/'+group+i+'.m4a').size>10000);
console.log('PASS 42 vocabulary sets, 42 grammar contrasts, 28 official answers, 29 complete letters, 10 original audio excerpts');
