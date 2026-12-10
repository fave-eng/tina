(() => {
  'use strict';
  const {stateGroups,doubleMeanings}=window.OGE_CLASS_DATA;
  const title='Глаголы состояния: от «я знаю» до «я обдумываю»';
  const books=[
    ['Раздел 9, упр. 9.2–9.3','Units 3–4, упр. 3.1 и 4.1','Сопоставить привычку и действие в момент речи.'],
    ['Раздел 9, упр. 9.2–9.4, с. 29 (PDF 30)','Unit 4, упр. 4.1, 4.3 и 4.4, с. 9 (PDF 20)','Объяснить, как значение меняет форму одного и того же глагола.'],
    ['Разделы 12–13','Unit 5, упр. 5.1','Восстановить события экскурсии по вчерашнему расписанию.'],
    ['Раздел 13','Units 5–6','Задать вопросы с did и уточнить, что происходило в конкретный момент.'],
    ['Разделы 16 и 21','Units 7, 13–14','Отделить результат к настоящему от события в законченное время.'],
    ['Раздел 18','Unit 8, упр. 8.1','Сначала спросить об опыте, затем уточнить время и место.'],
    ['Разделы 26–28','Units 19–21','Назвать намерение, договорённость и решение в момент речи.'],
    ['Разделы 26 и 29','Units 19 и 23','Предложить запасной план и договориться о встрече.']
  ];
  // Короткие задания на перенос после выбранного упражнения из личного экземпляра.
  const extraPractice=[
    ['English Grammar in Use, 2.1; Essential, 9.2.','The school library ___ (open) at half past eight every morning.','opens','The library — единственное число. Это расписание.'],
    null,
    ['English Grammar in Use, 5.1; Essential, 12.2.','Every day we go to school by bus. Вчера было так же: Yesterday we ___ by bus.','went','По модели рассказа о вчерашнем дне замените go на went.'],
    ['Essential, 13.2. В книге превратите утверждение в вопрос с Did.','You visited the museum. Спросите собеседника об этом: ___ the museum?','Did you visit','Did + you + начальная форма visit.'],
    ['English Grammar in Use, 7.1; Essential, 16.1.','The poster is ready now. Mia ___ (finish) it. Используйте Present Perfect.','has finished', 'Нам важен результат сейчас. Mia + has + V3.'],
    ['English Grammar in Use, 8.1; Essential, 18.1.','Задайте вопрос об опыте: ___ on stage? (you / ever / sing)','Have you ever sung','Have + you + ever + V3. Sing → sang → sung.'],
    ['English Grammar in Use, 20.1; Essential, 27.1.','Есть намерение. Спросите, кого пригласят: Who ___ to the party? (you / be going to / invite)','are you going to invite','Who — дополнение. После него am/is/are перед подлежащим.'],
    ['English Grammar in Use, 19.1; Essential, 26.2.','Поездка уже согласована. Спросите о месте ночёвки: Where ___ on Friday night? (you / stay, Present Continuous)','are you staying','Вопрос о договорённости: are + you + staying.']
  ];
  function sources(week,part){
    const row=books[(week-8)*2+part];
    if(!row)return '';
    return '<aside class="book-line"><b>Дополнительная практика Murphy</b><p><i>Essential Grammar in Use</i> (русское издание). '+row[0]+'.</p><p><i>English Grammar in Use</i> (4-е изд.). '+row[1]+'.</p><p>'+row[2]+'</p></aside>';
  }
  const groups='<div class="board-models">'+stateGroups.map(([group,terms])=>'<div><strong>'+group+'</strong><ul>'+terms.map(([en,ru])=>'<li><b lang="en">'+en+'</b> — '+ru+'</li>').join('')+'</ul></div>').join('')+'</div>';
  const contrasts='<div class="meaning-pairs">'+doubleMeanings.map(([verb,a,ru,b,ru2])=>'<article><h3 lang="en">'+verb+'</h3><div><p><b>Состояние</b><br><i lang="en">'+a+'</i><br>'+ru+'</p><p><b>Действие</b><br><i lang="en">'+b+'</i><br>'+ru2+'</p></div></article>').join('')+'</div>';
  const intro=()=>'<article class="lesson-sheet"><p class="time-note">Первые 12 минут · устная работа</p><h2>Сначала вспомните прошлую встречу</h2><p><b>0–4 мин.</b> Без словаря переведите «знать», «понимать», «верить», «нуждаться», «хотеть», «принадлежать», «считать», «иметь». Два слова употребите в собственных предложениях. Отметьте, какие стоит спросить ещё раз.</p><details><summary>Сверить опоры преподавателя</summary><p lang="en">know · understand · believe · need · want · belong to · think · have</p></details><h3>От знакомого примера к новому правилу</h3><p><b>4–8 мин.</b> Сравните <i>I usually walk to school</i> и <i>I am walking to school now</i>. Как сказать «Сейчас я понимаю вопрос»? <i>I understand the question now.</i> Слово now встречается в обеих ситуациях. Сначала определите, что означает глагол.</p><p><b>8–12 мин.</b> Дайте два контекста: <i>The soup tastes spicy.</i> Какая она на вкус? <i>The cook is tasting it.</i> Что делает повар? Попросите Кристину показать действие жестом и объяснить, почему в первом случае жест не нужен.</p><aside class="exam-aside"><b>Для ОГЭ</b><p>В демоверсии 2027, задание 22, KNOW превращается в <i>knows</i>: речь о знании, а <i>everyone</i> требует формы единственного числа. Проверьте и значение, и подлежащее. Четыре группы ниже — учебная опора.</p><a href="'+window.OGE_CLASS_EXAM.source(2027)+'">ФИПИ · демоверсия и ключи</a></aside>'+sources(8,1)+'<p><b>Цель урока.</b> Выбрать и объяснить форму незнакомого предложения, затем употребить один глагол в двух значениях в устном ответе.</p><a href="./#/слова-урока?week=8&part=1">Карточки для самостоятельного повторения</a></article>';
  function build({text,pick,oral,section,examPlayer}){
    return [
      section('Восстанови основу',5,'Впишите пропущенную часть. Прочитайте вслух и объясните, почему в вопросе нужен именно этот помощник.',[
        text('Essential 9.2 № 3 · Why ___ you laughing?','are','Вопрос о действии в процессе: are + you + laughing.'),
        text('Essential 9.2 № 7 · How much ___ it cost to stay at this hotel?','does','Cost выражает цену. С it вопрос начинается с does, после него — cost.'),
        text('My sister usually ___ (walk) to school.','walks','Привычка. С подлежащим my sister нужна форма walks.'),
        text('Today she ___ (walk) with me at this very moment.','is walking','Действие разворачивается сейчас. С she используем is walking.')
      ]),
      section('Четыре группы',6,'Прочитайте слова по группам. Закройте справочник, впишите глагол по смыслу и назовите его группу.',[
        text('Tea or juice? I ___ tea. (предпочитаю)','prefer','Предпочтение: prefer.'),
        text('What does this symbol ___? (означать)','mean','Мысли и знания. После does — начальная форма mean.'),
        text('That idea ___ (sound) useful.','sounds','Восприятие: идея кажется полезной. Idea — единственное число.'),
        text('These gloves ___ to my brother. (принадлежат)','belong','Владение: belong to. Gloves — множественное число, to уже дано.')
      ],'<details open><summary>Справочник · 24 глагола</summary>'+groups+'<p>В указанных значениях обычно выбираем Simple. Для see и hear естественно также can see / can hear.</p></details>'),
      section('Один глагол — два смысла',9,'Сравните пары. В каждом ответе назовите смысл: мнение, процесс, впечатление, проверка или договорённость.',[
        pick('I ___ you are right.','think',['am thinking','think'],'Это мнение, think = считать.'),
        text('Please give me a minute. I ___ (think) about your idea right now.','am thinking', 'Think about здесь означает обдумывать.'),
        pick('Those flowers ___ wonderful.','smell',['smell','are smelling'],'Описываем их запах.'),
        text('Watch the judge: she ___ (smell) each flower before giving it a score. Use the continuous form.','is smelling','Судья намеренно нюхает каждый цветок.'),
        text('We ___ (have) lunch at the moment.','are having','Have lunch обозначает действие.'),
        pick('I have an appointment. I ___ the doctor tomorrow. Use the arrangement form.','am seeing',['see','am seeing'],'See означает встретиться по договорённости.')
      ],'<details open><summary>Сравнить семь пар значений</summary>'+contrasts+'</details>'),
      section('Мастерская Murphy',7,'В двух соседних фразах ситуация почти одинаковая. Заполните пропуски, затем исправьте одну реплику и объясните, что именно меняет значение.',[
        text('English Grammar in Use 4.1 № 2 · Don’t put the dictionary away. ___ it. (I / use)',"I am using|I'm using",'Словарь прямо сейчас в работе.'),
        text('4.1 № 3 · Don’t put the dictionary away. ___ it. (I / need)','I need','Need выражает потребность.'),
        text('Essential 9.3 № 5 · Sarah is tired. ___ to go home now. (she / want)','she wants','Want выражает желание, с she нужна -s.'),
        text('Исправьте только сказуемое: The sauce is tasting too salty.','tastes','Это характеристика соуса. Сравните: The chef is tasting the sauce.'),
        pick('He is usually calm. Today he ___ impatient with the new players. Как подчеркнуть временное поведение?','is being',['is being','has'],'Be в Continuous описывает поведение в этой ситуации.')
      ],'<p class="book-line">Оригиналы открываются в ваших экземплярах: English Grammar in Use, с. 9; Essential Grammar in Use, с. 29. Для дополнительной работы — 4.3 № 4–5 и 9.4 № 8.</p>'),
      section('Услышь решение',6,'Послушайте сообщение Мэри дважды. Сначала определите цель звонка, затем выберите итоговый подарок. Объясните, какие варианты прозвучали до решения.',[
        pick(window.OGE_CLASS_EXAM.listening[1][0],'A pot plant.',window.OGE_CLASS_EXAM.listening[1][1],window.OGE_CLASS_EXAM.listening[1][3]),
        oral('What does Mary think her mum will like? Start with “Mary thinks …”.',['Назвала растение','Передала мнение в Present Simple'])
      ],examPlayer('written',1,'ФИПИ 2027 · подарок для мамы')),
      section('Мини-блок ОГЭ',8,'Преобразуйте слово в скобках. Прочитайте соседнее предложение: оно подсказывает смысл. Пишите полную форму с обычными пробелами.',[
        text('ФИПИ 2027, № 22 · But not everyone ___ the history of the Bolshoi Theatre. (KNOW)','knows','Everyone — единственное число. Речь о знании.'),
        text('Тренировка · The evening ticket ___ twelve pounds. Students pay less. (COST)','costs','The ticket — единственное число. Cost описывает стоимость.'),
        text('Тренировка · Look at Jo! She ___ the map to find the entrance right now. (STUDY)','is studying','Действие в процессе: is studying. При добавлении -ing буква y сохраняется.'),
        text('Тренировка · These programmes ___ to the theatre. Please leave them here. (BELONG)','belong','These programmes — множественное число. Belong to описывает принадлежность.'),
        text('Тренировка · The visitor ___ confused. Can you help him? (SEEM)','seems','Seem обозначает впечатление; visitor — единственное число.')
      ],'<p class="book-line">Первый пример — из демоверсии. Остальные составлены для тренировки того же навыка.</p>'),
      section('Ответь и перенеси в речь',7,'Прослушайте вопрос электронного помощника. Ответьте о себе за 40 секунд. Затем разыграйте сцену в школьном кафе и завершите короткой самопроверкой.',[
        oral('Ответь на вопрос из записи и добавь одну конкретную деталь.',['Ответила на заданный вопрос','Построила полное предложение']),
        oral('At the school café: What does the soup taste like? What is the cook doing? Which dish do you prefer, and why?',['Описала вкус в Simple','Назвала действие повара в Continuous','Объяснила предпочтение с because']),
        oral('Выходной билет: возьми look или think. Скажи две новые фразы про одну ситуацию и объясни обе формы.',['Сохранила один глагол в двух значениях','Объяснила различие без подсказки'])
      ],examPlayer('oral',0,'ФИПИ 2027 · электронный помощник'))
    ];
  }
  window.OGE_STATIVE_WORKSHOP={title,intro,sources,build,extraPractice};
})();
