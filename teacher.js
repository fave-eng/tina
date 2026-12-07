(() => {
  'use strict';
  const course = window.OGE_COURSE_SCHEDULE;
  const selector = document.getElementById('week');
  const first = 8, workshops = window.OGE_WORKSHOPS;
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const list = values => '<ol>' + values.map(v => '<li>' + esc(v) + '</li>').join('') + '</ol>';
  const date = t => new Intl.DateTimeFormat('ru', {day:'numeric', month:'long',timeZone:'UTC'}).format(t);
  for (const [n, topic] of workshops.entries()) {
    const start = Date.UTC(2026,11,7 + n * 7);
    const end = Math.min(start + 6 * 86400000, Date.UTC(2027,4,1));
    selector.add(new Option(date(start) + ' – ' + date(end) + ' · ' + topic[0], first+n));
  }
  function keys(label, questions) {
    return '<details><summary>' + esc(label) + '</summary><ol>' + questions.map(q =>
      '<li>' + esc(q.question) + '<p><strong>' + esc(q.answer.split('|').join(' / ')) + '</strong> · ' + esc(q.explain) + '</p></li>'
    ).join('') + '</ol></details>';
  }
  function render() {
    const requested = Number(new URLSearchParams(location.search).get('week'));
    const i = Number.isInteger(requested) && requested >= first && requested < first + workshops.length ? requested : course.current();
    selector.value = String(i);
    document.getElementById('student-view').href = './#/курс-неделя?week=' + i;
    const b = course.build(i), [title, situation, questions, followup,, source] = b.t;
    const letter = window.OGE_EMAIL35_PROMPTS[i];
    document.getElementById('materials').innerHTML = `
      <article><h2>${esc(title)}</h2><h3>Занятие 1 · Грамматика и чтение · 60 минут</h3>
      <p>5 мин · Попросите привести пример с прошлого занятия. 12 мин · Разберите правило и пример ниже. 15 мин · Дайте выполнить преобразования. 18 мин · Прочитайте текст и проверьте три утверждения. 10 мин · Попросите объяснить два решения своими словами.</p>
      <h3>${esc(b.tip.title)}</h3><p>${esc(b.dec?.grammar || b.tip.nuance)}</p>
      <blockquote lang="en">${esc(b.tip.example)}</blockquote>${b.dec ? '<p>'+esc(b.dec.compare)+'</p>' : ''}
      ${keys('Грамматика · задания, ключи и пояснения',b.lesson)}
      <h3>Чтение</h3><p lang="en">${esc(b.reading.text)}</p>
      <p>Перед проверкой попросите указать фразу из текста. Для ответа Not stated спросите, какой информации не хватает.</p>
      ${keys('Чтение · утверждения и доказательства',b.inquiry)}</article>
      <article><h2>Занятие 2 · Лексика и говорение · 60 минут</h2>
      <p>5 мин · Устный пересказ аудио из ДЗ. 12 мин · Разбор выражений. 13 мин · Примеры с новой лексикой. 20 мин · Диалог со сменой ролей. 10 мин · Обратная связь и вторая попытка.</p>
      <p>${b.words.map(w => '<strong>'+esc(w.en)+'</strong> — '+esc(w.ru)).join(' · ')}</p>
      ${keys('Проверка лексики', b.vocab)}
      <h3>Сценарий разговора</h3><p>${esc(situation)}</p>${list(questions.split('|'))}
      <p>${esc(followup)}</p><p>Выберите один ответ Кристины. Спросите <i>Why?</i> или <i>Can you give me an example?</i> Попросите повторить расширенный ответ без опоры на запись.</p></article>
      <article><h2>Домашние задания</h2><h3>1 · Грамматика и аудирование</h3>
      ${keys('Преобразования · ключи и разбор', b.hw)}
      <p>Перед первым прослушиванием дайте прочитать вопросы. После второго попросите назвать фразу, по которой удалось выбрать ответ.</p>
      <audio controls preload="none" aria-label="Аудиозапись недели" src="assets/course-audio/w${i}.m4a"></audio>
      <details><summary>Текст аудиозаписи</summary><p lang="en">${esc(b.listen.text)}</p></details>
      ${keys('Аудирование · вопросы и ключи', b.listening)}
      <h3>2 · Письмо и повторение</h3><p>Письмо от ${esc(letter.friend)} · ${esc(letter.subject)}</p><blockquote lang="en">${esc(letter.intro)}</blockquote>${list(letter.questions)}
      <p>Проверьте, есть ли содержательный ответ на каждый из трёх вопросов. Затем разберите деление на абзацы и формы глаголов. Ориентир объёма — 100–120 слов. В конце попросите переписать одну фразу с учётом разбора.</p></article>
      <article><h2>Материалы к неделе</h2><p>${esc(source)} ${i < 12 ? 'Macmillan Exam Skills for Russia B1, справочник, Unit '+[1,2,4,7][i-first]+'.' : ''}</p>
      <p>Ключи выше относятся к упражнениям сайта. Демоверсию, запись и критерии экзамена можно взять из <a href="https://fipi.ru/oge/demoversii-specifikacii-kodifikatory">комплекта ФИПИ</a>.</p></article>`;
  }
  selector.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.set('week',selector.value);
    history.pushState(null,'',url);
    render();
  });
  window.addEventListener('popstate',render);
  render();
})();
