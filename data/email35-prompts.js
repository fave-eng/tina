/* Авторские задания (не копии вариантов ФИПИ). 29 недель с 12 октября 2026 года. */
window.OGE_EMAIL35_PROMPTS = [
 ['Molly','School subjects','My school year has become very busy, and I am trying to make time for everything.', ['What subject do you enjoy most at school and why?', 'What do you usually do after your lessons?', 'What would you change about your school if you could?']],
 ['Ben','Free time','This weekend I tried a new hobby, and it was much more fun than I expected.', ['What do you usually do in your free time?', 'Who do you prefer spending weekends with and why?', 'What new hobby would you like to try?']],
 ['Kate','Healthy habits','Our class is discussing ways to stay healthy during the school year.', ['What do you usually have for breakfast?', 'How do you keep fit?', 'Why is getting enough sleep important for teenagers?']],
 ['Andrew','Learning languages','I have decided to start learning another foreign language this year.', ['What do you find most difficult about learning English?', 'How do you practise English outside school?', 'What advice would you give a beginner?']],
 ['Lucy','Reading','I have just finished a really interesting book and cannot wait to choose another one.', ['What kinds of books do you like reading?', 'Where do you usually get books?', 'Would you rather read a book or watch its film adaptation and why?']],
 ['Tom','School events','Our school is preparing a special event for the end of the term.', ['What school events do you enjoy?', 'Have you ever helped to organise a school event?', 'What event would you like your school to hold and why?']],
 ['Mary','Russian towns','I have seen photographs of small Russian towns and would love to visit one.', ['What small Russian town would you recommend and why?', 'What is the best way to travel around Russia?', 'Would you prefer living in a big city or a small town and why?']],
 ['Sam','Sports','I am thinking about joining a school sports club this month.', ['What sport do you like watching or playing?', 'How often do you do physical exercise?', 'Do you think all schoolchildren should do sports and why?']],
 ['Emily','Food and cooking','Last night my family cooked dinner together, and everyone chose a different dish.', ['What is your favourite meal?', 'Can you cook anything yourself?', 'Is it better to eat at home or in a café and why?']],
 ['Jack','Pets','My neighbours have just adopted a puppy, and I often help them look after it.', ['Do you have a pet or would you like one?', 'What responsibilities do pet owners have?', 'Should animals be kept in zoos and why?']],
 ['Sophie','Music','I went to a concert for the first time last weekend.', ['What kind of music do you listen to?', 'When and where do you usually listen to music?', 'Would you like to learn a musical instrument and why?']],
 ['Daniel','Technology','I have started using a new app to organise my homework.', ['Which devices do you use most often?', 'How does technology help you study?', 'What are the disadvantages of spending too much time online?']],
 ['Emma','Friendship','My best friend is moving to another city, but we want to stay in touch.', ['What qualities make someone a good friend?', 'How do you usually spend time with your friends?', 'Can people become close friends online and why?']],
 ['Oliver','Holidays','My family is choosing where to go on holiday next summer.', ['Where do you usually spend your holidays?', 'What was your most memorable trip?', 'Would you prefer a beach holiday or a city break and why?']],
 ['Grace','Nature','Our town has organised a day when volunteers will clean a local park.', ['What places in nature do you enjoy visiting?', 'How can teenagers help the environment?', 'Is it better to live in the countryside or the city and why?']],
 ['Max','Films','I watched a film that made me think about an important problem.', ['What kinds of films do you prefer?', 'Who do you usually watch films with?', 'Can films teach people useful lessons and why?']],
 ['Ella','Celebrations','We are planning a birthday surprise for my younger brother.', ['How do you usually celebrate your birthday?', 'What present would make you happy?', 'Do you prefer large parties or quiet celebrations and why?']],
 ['Harry','Future jobs','Our class visited a careers exhibition yesterday.', ['What job would you like to do in the future?', 'Which school subjects might help you with that job?', 'What is more important in a job, a good salary or enjoying the work, and why?']],
 ['Amy','Shopping','I have started saving money instead of buying everything I want immediately.', ['What do you usually spend pocket money on?', 'Do you prefer shopping online or in shops?', 'Why is it useful for teenagers to learn how to manage money?']],
 ['Leo','Volunteering','Some of my classmates volunteer at an animal shelter every Saturday.', ['Have you ever helped someone in your community?', 'What volunteer activities could teenagers do?', 'Why do you think volunteering is important?']],
 ['Olivia','Travelling by train','I am planning my first long train journey with my family.', ['What transport do you use most often?', 'What do you like and dislike about travelling by train?', 'Where in Russia would you like to travel and why?']],
 ['Noah','Study stress','There are so many tests at school this month, and I want to stay calm.', ['How do you prepare for difficult tests?', 'What helps you relax after studying?', 'Should students have less homework and why?']],
 ['Chloe','Languages and culture','We had an international day at school and learned about other countries.', ['What foreign culture interests you most?', 'How can people learn about other cultures?', 'Would you like to study abroad and why?']],
 ['George','Social media','Our teachers asked us to think about the time we spend on social networks.', ['Which social networks or websites do teenagers use in your country?', 'What are the benefits of social media?', 'What rules can help people use social media safely?']],
 ['Isla','City life','Our town is going to build a new sports centre and a bigger library.', ['What facilities are available for teenagers where you live?', 'What is missing from your town or neighbourhood?', 'What would make your area a better place to live?']],
 ['James','Family traditions','My grandmother taught me a tradition that our family has followed for years.', ['What traditions does your family have?', 'How do you usually spend time with your relatives?', 'Why do you think family traditions matter?']],
 ['Lily','Art and creativity','I have joined an art club where we learn different techniques.', ['What creative activity do you enjoy?', 'Do you think art should be a compulsory school subject?', 'What would you like to create if you had enough time and money?']],
 ['Oscar','Exams and motivation','My exams are getting closer, and I am making a revision plan.', ['Which study method works best for you?', 'How do you stay motivated when a subject is difficult?', 'What will you do after your exams and why?']],
 ['Mia','Plans for summer','The school year is nearly over, and I am excited about the coming holidays.', ['What would you like to do this summer?', 'Who would you like to spend more time with?', 'What new skill do you hope to learn and why?']]
].map((r,i)=>({week:i+1,friend:r[0],subject:r[1],intro:r[2],questions:r[3]}));

// Дополнительный авторский контекст. Имена, темы и три вопроса сохраняют прежнюю привязку к работам.
(() => {
  const details=[
    'Our timetable changed on Monday, so I am still getting used to the new lessons.',
    'My cousin brought a camera and we spent the afternoon taking photos in the park.',
    'We kept a diary for a week and then compared our ideas in class.',
    'I can already introduce myself, but listening to people speak is much harder.',
    'I liked the ending so much that I told my cousin about the story.',
    'My friends are making posters and I have offered to help with the music.',
    'The wooden houses in one of the pictures looked quite different from the buildings here.',
    'I watched a practice session yesterday and the team seemed very friendly.',
    'I made soup for the first time. My brother baked some bread to go with it.',
    'Yesterday I took it for a short walk and it tried to chase every leaf.',
    'The singer invited the audience to join in and everyone around me knew the words.',
    'It reminds me about projects and lets me keep my notes in one place.',
    'I have been comparing a few ideas with my classmates and would love to hear yours.',
    'We discussed it at home last night, and everyone had a slightly different opinion.',
    'Our teacher asked us to find out how people our age feel about this.',
    'I am putting together a short piece for our class blog and I would love your perspective.',
    'It made me wonder how things work where you live.',
    'My best friend and I talked about it on the way home from school.',
    'I want to tell my classmates about the experiences of someone from another country.',
    'My older cousin gave me some interesting advice about it yesterday.',
    'We have been collecting ideas for a school project and yours would really help.',
    'I promised my friends I would ask what you think about it.',
    'Yesterday we had a lively discussion about it in our English class.',
    'Everyone had an idea to share and I thought of asking you too.',
    'I am looking forward to seeing how these changes turn out.',
    'I like hearing the stories people tell when our family gets together.',
    'Last week I tried sketching a portrait and my friend tried painting a landscape.',
    'A short break after a difficult exercise seems to help me concentrate.',
    'My cousin may come to stay for a few days, so we are making plans together.'
  ];
  window.OGE_EMAIL35_PROMPTS.forEach((p,i)=>{
    p.paragraphs=['Hi Kristina,',p.intro+' '+details[i],p.questions.join(' '),'Write back soon!','Best wishes,',p.friend];
  });
})();
