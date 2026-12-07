(() => {
  const url='https://doc.fipi.ru/oge/demoversii-specifikacii-kodifikatory/';
  const listening=[
    ['The hiking instructor advises the hikers on ...',['how to cook food on a fire.','what to wear on the hiking trip.','how to find the way through the forest.'],1,'Инструктор советует надеть длинные брюки, чтобы защитить ноги. Барбекю упомянуто как деталь маршрута.'],
    ['What present does Mary suggest buying for their mother?',['A pot plant.','An umbrella.','A cherry cake.'],0,'Торт уже заказан, зонт Мэри отвергла из-за рисунка. Купить сейчас она предлагает растение.'],
    ['Nancy doesn’t want to participate in the family business because ...',['she is allergic to cats.','she doesn’t like animals.','she’s chosen another profession.'],2,'Отделите выбор будущей профессии от реплик о животных.'],
    ['What are Alice and Ron going to have for lunch?',['Pancakes.','Spaghetti.','Sandwiches.'],1,'Вопрос о принятом решении. Сначала собеседники обсуждают другие возможные блюда.']
  ];
  const survey=['How many lessons do you usually have?','What do you usually do after lessons?','How much time do you need to do your homework?','Who helps you to do your homework?','Do you use the Internet when you do your homework? What for?','What would you recommend to a student who wants to spend less time on his/her homework?'];
  const evidence={
    2027:['Камень под деревом обозначал место истока.','Найдите описание погоды за всю неделю.','Травма Мартина есть в тексте. Кто нёс рюкзак после неё, автор не сообщает.','Первую ночь друзья провели в гостинице.','Названа цель остановки у статуи, но не число туристов.','Ближе к Лондону по Темзе шли лодки и суда.','В последний день бегуны проходили мимо лондонских достопримечательностей.'],
    2024:['В тексте нет сравнения со всеми другими музеями России.','Найдите абзац о Екатерине II и статусе кошек.','Перевозка произведений искусства не доказывает перевозку кошек вместе с ними.','Сравните attic и basement.','Найдите описание еды и ухода за животными.','Летом кошки выходят на газоны и во дворы.','Указаны условия усыновления, но не льгота на посещение.'],
    2025:['Участие Брайсона в разговоре не устанавливает его знакомство с дядей.','Сопоставьте суммы и получателей в завещании.','Точная дата её приезда не указана.','Найдите вопрос, с которым Уильям обратился к слепому.','Сравните, что Уильям знает и что говорит мисс Хейден.','Проверьте, приняла ли она деньги.','В финале герой меняет рассказ о деньгах. Сверьте это решение с условием завещания.'],
    2026:['Сопоставьте покупку деревянной совы с утверждением о коллекции.','Найдите, что сказано о заработке Джоан.','Как изменилась Джоан после покупки?','Найдите, что привело её на занятия гончарным делом.','Найдите результат участия в выставках.','В последнем абзаце сказано, какой рисунок был на каждом изделии.','Автор заканчивает рассказ последними годами её жизни. Судьба совы после смерти Джоан не описана.']
  };
  window.OGE_CLASS_EXAM={listening,survey,evidence,source:year=>url+year+'/aya_9_'+year+'.zip'};
})();
