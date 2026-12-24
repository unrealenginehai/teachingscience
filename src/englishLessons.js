import lessonExtensions from './englishLessonExtensions'
import lessonDetails from './englishLessonDetails'

const englishLessons = [
  {
    title: 'Simple Present: Affirmative Sentences',
    concept: 'Use the simple present for routines, habits, facts, and things that are generally true. Add -s or -es to most verbs after he, she, it, or one person’s name.',
    pattern: 'I / we / you / they + base verb · he / she / it + verb-s/-es',
    examples: ['I practise English after dinner.', 'Maya teaches science at a school.'],
    practice: [
      { question: 'Complete: My brother ___ (watch) the news every evening.', answer: 'My brother watches the news every evening.', explanation: '“My brother” is singular, so watch becomes watches.' },
      { question: 'Choose: They (walk / walks) to the library on Saturdays.', answer: 'walk', explanation: 'Use the base verb with they.' },
    ],
  },
  {
    title: 'Simple Present: Negative Sentences',
    concept: 'Make a simple-present negative with do not or does not. After does not, keep the main verb in its base form.',
    pattern: 'I / we / you / they + do not + base verb · he / she / it + does not + base verb',
    examples: ['We do not open the shop on Sundays.', 'Ravi does not eat meat.'],
    practice: [
      { question: 'Make this negative: She likes cold coffee.', answer: 'She does not like cold coffee.', explanation: 'Use does not with she, then use the base verb like.' },
      { question: 'Complete: I ___ (not / drive) to work.', answer: 'I do not drive to work.', explanation: 'Use do not with I.' },
    ],
  },
  {
    title: 'Simple Present: Yes/No Questions',
    concept: 'Put do or does before the subject to ask about routines or general facts. The main verb stays in its base form.',
    pattern: 'Do / Does + subject + base verb + ...?',
    examples: ['Do your friends play chess?', 'Does Lina speak French?'],
    practice: [
      { question: 'Make a question: He works nearby.', answer: 'Does he work nearby?', explanation: 'Use does with he, and remove -s from the main verb.' },
      { question: 'Complete: ___ they need a map?', answer: 'Do they need a map?', explanation: 'Use do with they.' },
    ],
  },
  {
    title: 'Simple Present: Mixed Practice',
    concept: 'Choose the positive, negative, or question form to match what you mean. With does and does not, the main verb has no -s ending.',
    pattern: 'Positive: subject + verb · Negative: subject + do/does not + base verb · Question: Do/Does + subject + base verb?',
    examples: ['Asha reads daily, but her cousins do not read in the morning.', 'Does your class start at nine?'],
    practice: [
      { question: 'Correct the sentence: Does Amir walks to class?', answer: 'Does Amir walk to class?', explanation: 'After does, use the base verb walk.' },
      { question: 'Complete: The bus ___ (not / stop) here after 10 p.m.', answer: 'The bus does not stop here after 10 p.m.', explanation: 'The bus is singular, so use does not.' },
    ],
  },
  {
    title: 'Present Continuous',
    concept: 'Use the present continuous for an action happening now or around now. Pair am, is, or are with a verb ending in -ing.',
    pattern: 'Subject + am/is/are + verb-ing',
    examples: ['I am learning a new song.', 'The children are drawing in the garden.'],
    practice: [
      { question: 'Complete: Nia ___ (write) an email right now.', answer: 'Nia is writing an email right now.', explanation: 'Use is with Nia and add -ing to write.' },
      { question: 'Choose: We (am / are) waiting outside.', answer: 'are', explanation: 'Use are with we.' },
    ],
  },
  {
    title: 'Simple Present or Present Continuous?',
    concept: 'Use the simple present for regular or usual actions. Use the present continuous for something happening now or temporarily.',
    pattern: 'Routine: simple present · Happening now: am/is/are + verb-ing',
    examples: ['He cycles to work most days.', 'He is taking the train this week.'],
    practice: [
      { question: 'Complete: I usually ___ (cook) at home, but tonight I ___ (order) food.', answer: 'I usually cook at home, but tonight I am ordering food.', explanation: 'Usually describes a routine; tonight describes a current, temporary plan.' },
      { question: 'Choose: Listen! The baby (cries / is crying).', answer: 'is crying', explanation: 'Listen! signals an action happening now.' },
    ],
  },
  {
    title: 'Simple Past',
    concept: 'Use the simple past for a completed event at a finished time. Regular verbs usually add -ed; many common verbs have an irregular past form.',
    pattern: 'Subject + past-tense verb',
    examples: ['We visited the museum last Friday.', 'Sam found his keys yesterday.'],
    practice: [
      { question: 'Complete: They ___ (finish) the project last night.', answer: 'They finished the project last night.', explanation: 'Finish is regular; add -ed.' },
      { question: 'Complete: I ___ (take) the earlier train.', answer: 'I took the earlier train.', explanation: 'Take has the irregular past form took.' },
    ],
  },
  {
    title: 'Past Continuous',
    concept: 'Use the past continuous for an action that was in progress at a particular past time. It often gives background to a shorter event.',
    pattern: 'Subject + was/were + verb-ing',
    examples: ['At six, I was making dinner.', 'They were talking when the lights went out.'],
    practice: [
      { question: 'Complete: We ___ (walk) home when it began to snow.', answer: 'We were walking home when it began to snow.', explanation: 'The walk was already in progress; use were walking.' },
      { question: 'Choose: At noon, Jo (was / were) studying.', answer: 'was', explanation: 'Use was with the singular subject Jo.' },
    ],
  },
  {
    title: 'Simple Future',
    concept: 'Use will plus the base verb for predictions, quick decisions, offers, and promises about the future.',
    pattern: 'Subject + will + base verb',
    examples: ['I will send you the notes tonight.', 'I think the weather will improve.'],
    practice: [
      { question: 'Complete: I think our team ___ (win) tomorrow.', answer: 'I think our team will win tomorrow.', explanation: 'Place will before the base verb win.' },
      { question: 'Make a promise: I ___ (help) you carry those boxes.', answer: 'I will help you carry those boxes.', explanation: 'Use will plus the base verb to make a promise.' },
    ],
  },
  {
    title: 'Future Continuous',
    concept: 'Use the future continuous for an action that will be in progress at a particular future time.',
    pattern: 'Subject + will be + verb-ing',
    examples: ['At this time tomorrow, we will be flying to Delhi.', 'She will be taking her exam at ten.'],
    practice: [
      { question: 'Complete: At 8 p.m., they ___ (watch) the match.', answer: 'At 8 p.m., they will be watching the match.', explanation: 'Use will be followed by watching.' },
      { question: 'Complete: This time next week, I ___ (stay) with my aunt.', answer: 'This time next week, I will be staying with my aunt.', explanation: 'A future time point frames an action in progress.' },
    ],
  },
  {
    title: 'Present Perfect',
    concept: 'Use the present perfect for past events connected to the present, life experiences, or results when the exact finished time is not the focus.',
    pattern: 'Subject + have/has + past participle',
    examples: ['I have lost my umbrella, so I will borrow one.', 'Neel has visited Jaipur twice.'],
    practice: [
      { question: 'Complete: We ___ (finish) our homework, so we can play.', answer: 'We have finished our homework, so we can play.', explanation: 'Use have with we and the past participle finished.' },
      { question: 'Complete: Mira ___ (see) that film before.', answer: 'Mira has seen that film before.', explanation: 'Use has with Mira; the past participle of see is seen.' },
    ],
  },
  {
    title: 'Present Perfect Continuous',
    concept: 'Use the present perfect continuous to emphasize how long an activity has continued from the past up to now.',
    pattern: 'Subject + have/has been + verb-ing',
    examples: ['I have been reading for an hour.', 'It has been raining since dawn.'],
    practice: [
      { question: 'Complete: They ___ (wait) for the bus for twenty minutes.', answer: 'They have been waiting for the bus for twenty minutes.', explanation: 'Use have been with they, then the -ing form.' },
      { question: 'Complete: Arjun ___ (learn) guitar since June.', answer: 'Arjun has been learning guitar since June.', explanation: 'Use has been with Arjun; since introduces the starting point.' },
    ],
  },
  {
    title: 'Past Perfect',
    concept: 'Use the past perfect to show that one past action happened before another past action or time.',
    pattern: 'Subject + had + past participle',
    examples: ['The train had left before we reached the station.', 'I had packed my bag when my ride arrived.'],
    practice: [
      { question: 'Complete: By the time the show began, we ___ (find) our seats.', answer: 'By the time the show began, we had found our seats.', explanation: 'Finding the seats happened before the show began.' },
      { question: 'Complete: She ___ (already / eat) when I called.', answer: 'She had already eaten when I called.', explanation: 'Use had plus the past participle eaten for the earlier action.' },
    ],
  },
  {
    title: 'Past Perfect Continuous',
    concept: 'Use the past perfect continuous to emphasize the duration of an activity that was happening before a later past event or time.',
    pattern: 'Subject + had been + verb-ing',
    examples: ['He had been practising for weeks before the concert.', 'We had been driving for two hours when we stopped.'],
    practice: [
      { question: 'Complete: I ___ (work) for an hour before the meeting started.', answer: 'I had been working for an hour before the meeting started.', explanation: 'The activity continued up to the later past event.' },
      { question: 'Complete: They ___ (live) there for years before they moved.', answer: 'They had been living there for years before they moved.', explanation: 'Use had been plus the -ing form to emphasize duration.' },
    ],
  },
  {
    title: 'Future Perfect',
    concept: 'Use the future perfect for an action that will be complete before a stated future time or event.',
    pattern: 'Subject + will have + past participle',
    examples: ['By Friday, I will have submitted the form.', 'The guests will have arrived before sunset.'],
    practice: [
      { question: 'Complete: By 6 p.m., we ___ (complete) the setup.', answer: 'By 6 p.m., we will have completed the setup.', explanation: 'The setup will be finished before the future deadline.' },
      { question: 'Complete: She ___ (return) by the time dinner is ready.', answer: 'She will have returned by the time dinner is ready.', explanation: 'Use will have plus the past participle returned.' },
    ],
  },
  {
    title: 'Future Perfect Continuous',
    concept: 'Use the future perfect continuous to emphasize the duration of an activity up to a particular future time.',
    pattern: 'Subject + will have been + verb-ing',
    examples: ['By July, I will have been working here for a year.', 'At noon, she will have been travelling for six hours.'],
    practice: [
      { question: 'Complete: By next month, he ___ (train) for six months.', answer: 'By next month, he will have been training for six months.', explanation: 'The duration is measured up to a future point.' },
      { question: 'Complete: At 9 p.m., we ___ (drive) for four hours.', answer: 'At 9 p.m., we will have been driving for four hours.', explanation: 'Use will have been followed by the -ing form.' },
    ],
  },
  {
    title: 'Review: The Twelve Tenses',
    concept: 'Review tense by deciding when an action happens and whether it is a routine, in progress, completed, or continuing over time.',
    pattern: 'Present / past / future × simple / continuous / perfect / perfect continuous',
    examples: ['Every day, I walk; right now, I am walking.', 'I had eaten before they arrived; I will have eaten by six.'],
    practice: [
      { question: 'Complete: She ___ (study) now, but she usually ___ (read) in the evening.', answer: 'She is studying now, but she usually reads in the evening.', explanation: 'Use present continuous for now and simple present for a routine.' },
      { question: 'Complete: By the time we arrived, the film ___ (start).', answer: 'By the time we arrived, the film had started.', explanation: 'The film started before the later past event.' },
    ],
  },
  {
    title: 'Active and Passive Voice',
    concept: 'In active voice, the subject does the action. In passive voice, the receiver of the action is the focus; use the right form of be plus a past participle.',
    pattern: 'Active: doer + verb + receiver · Passive: receiver + be + past participle (+ by doer)',
    examples: ['Active: The chef prepared the meal. Passive: The meal was prepared by the chef.', 'The team will announce the results. The results will be announced.'],
    practice: [
      { question: 'Change to passive: The workers painted the gate.', answer: 'The gate was painted by the workers.', explanation: 'Make the receiver the subject and use was + painted.' },
      { question: 'Complete: The invitations ___ (send) yesterday.', answer: 'The invitations were sent yesterday.', explanation: 'Use were with plural invitations and the past participle sent.' },
    ],
  },
  {
    title: 'Direct and Indirect Speech',
    concept: 'Direct speech quotes someone’s exact words. Indirect speech reports the meaning without quotation marks; pronouns and verb tenses may change to fit the reporting context.',
    pattern: 'Direct: She said, “I am ready.” · Reported: She said (that) she was ready.',
    examples: ['Direct: Omar said, “I need help.” Reported: Omar said that he needed help.', 'Direct: Lina said, “We are leaving.” Reported: Lina said that they were leaving.'],
    practice: [
      { question: 'Report this: Ravi said, “I am tired.”', answer: 'Ravi said that he was tired.', explanation: 'Change I to he and am to was in this past reporting context.' },
      { question: 'Report this: Ana said, “I like this song.”', answer: 'Ana said that she liked that song.', explanation: 'The pronoun and verb shift to match the reporting sentence.' },
    ],
  },
  {
    title: 'Modal Verbs',
    concept: 'Modal verbs add meanings such as ability, permission, advice, possibility, or obligation. Follow a modal with the base form of the main verb.',
    pattern: 'Subject + modal + base verb',
    examples: ['You should save a copy of your work. (advice)', 'May I borrow your dictionary? (permission)'],
    practice: [
      { question: 'Give advice: You ___ (should / must) rest if you feel unwell.', answer: 'You should rest if you feel unwell.', explanation: 'Should is a natural way to give advice.' },
      { question: 'Correct the sentence: He can speaks Spanish.', answer: 'He can speak Spanish.', explanation: 'Use the base verb after can.' },
    ],
  },
  {
    title: 'First and Second Conditionals',
    concept: 'Use the first conditional for a real future possibility and the second conditional for an imagined or unlikely situation.',
    pattern: 'First: if + present, will + verb · Second: if + past, would + verb',
    examples: ['If the weather is clear, we will eat outside. (real future possibility)', 'If I had more free time, I would learn the piano. (imagined situation)'],
    practice: [
      { question: 'Complete the real possibility: If it ___ (rain) tomorrow, we ___ (stay) inside.', answer: 'If it rains tomorrow, we will stay inside.', explanation: 'A first conditional uses present simple after if and will in the result.' },
      { question: 'Complete the imagined situation: If I ___ (live) near the sea, I ___ (swim) every morning.', answer: 'If I lived near the sea, I would swim every morning.', explanation: 'A second conditional uses past simple in the if-clause and would + base verb in the result.' },
    ],
  },
  {
    title: 'Third Conditional',
    concept: 'Use the third conditional to imagine a different past and its unreal past result. It describes something that did not happen.',
    pattern: 'If + past perfect, would have + past participle',
    examples: ['If we had left earlier, we would have caught the bus.', 'She would have joined us if she had known about the plan.'],
    practice: [
      { question: 'Complete: If I ___ (set) an alarm, I ___ (not / miss) the train.', answer: 'If I had set an alarm, I would not have missed the train.', explanation: 'Use past perfect in the if-clause and would have + participle in the result.' },
      { question: 'Complete: They would have won if they ___ (practise) more.', answer: 'They would have won if they had practised more.', explanation: 'The if-clause needs had plus the past participle.' },
    ],
  },
  {
    title: 'Mixed Conditionals',
    concept: 'Mixed conditionals connect an unreal situation in one time with a result in another time, often an imagined past cause with a present result.',
    pattern: 'Past condition → present result: If + past perfect, would + base verb',
    examples: ['If I had taken that job, I would live in Pune now.', 'If Maya were more organised, she would not have missed yesterday’s appointment.'],
    practice: [
      { question: 'Complete: If he had learned to swim, he ___ (feel) safer at the beach now.', answer: 'If he had learned to swim, he would feel safer at the beach now.', explanation: 'The past condition has a present result, so use would + base verb.' },
      { question: 'Complete: If I were less shy, I ___ (speak) at the event last week.', answer: 'If I were less shy, I would have spoken at the event last week.', explanation: 'A present unreal condition has an imagined past result.' },
    ],
  },
  {
    title: 'Gerunds and Infinitives',
    concept: 'A gerund is an -ing verb form used like a noun. An infinitive uses to plus the base verb. Some verbs are commonly followed by one form, and others allow both.',
    pattern: 'Gerund: verb-ing · Infinitive: to + base verb',
    examples: ['We enjoy solving puzzles. (gerund)', 'I hope to visit the coast. (infinitive)'],
    practice: [
      { question: 'Complete: She enjoys ___ (paint) landscapes.', answer: 'She enjoys painting landscapes.', explanation: 'Enjoy is followed by a gerund.' },
      { question: 'Complete: They decided ___ (leave) early.', answer: 'They decided to leave early.', explanation: 'Decide is followed by an infinitive.' },
    ],
  },
  {
    title: 'Prepositions: In, On, At, To, From, By',
    concept: 'Prepositions show relationships such as time, place, direction, origin, or method. Common time patterns include at for a precise time, on for a day or date, and in for a month, year, or longer period.',
    pattern: 'at 7:30 · on Monday · in August · go to a place · travel by bus',
    examples: ['The lesson starts at 8:15 on Tuesday.', 'We travelled by train from Surat to Vadodara.'],
    practice: [
      { question: 'Complete: Our holiday begins ___ June.', answer: 'Our holiday begins in June.', explanation: 'Use in with a month.' },
      { question: 'Complete: The meeting is ___ Friday ___ 3 p.m.', answer: 'The meeting is on Friday at 3 p.m.', explanation: 'Use on for a day and at for a precise time.' },
    ],
  },
]

export default englishLessons.map((lesson, index) => {
  const extension = lessonExtensions[index]
  const detail = lessonDetails[index]
  return {
    ...lesson,
    ...detail,
    tip: extension.tip,
    examples: [...lesson.examples, extension.example],
    practice: [...lesson.practice, extension.practice, ...detail.practice],
  }
})
