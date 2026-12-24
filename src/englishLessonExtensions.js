const lessonExtensions = [
  {
    tip: 'For he, she, it, or one person’s name, most verbs take -s. Add -es after endings such as -ch, -sh, -x, or -o; change consonant + y to -ies.',
    example: 'The museum closes at five, and Priya studies there every Saturday.',
    practice: { question: 'Complete: The shop ___ (close) at 8 p.m.', answer: 'The shop closes at 8 p.m.', explanation: 'Close ends in -se; for a singular subject, add -s.' },
  },
  {
    tip: 'Do not put -s on the main verb after does not. The -s is already carried by does: “does not enjoy,” not “does not enjoys.”',
    example: 'Our neighbours do not keep pets, but their son does not mind dogs.',
    practice: { question: 'Correct the sentence: My aunt does not drives at night.', answer: 'My aunt does not drive at night.', explanation: 'After does not, use the base verb drive.' },
  },
  {
    tip: 'A short answer repeats the helper verb: “Yes, she does” or “No, they do not.” Do not repeat the main verb in the short answer.',
    example: 'Does your library open early? Yes, it does.',
    practice: { question: 'Give a short negative answer: “Do your cousins live nearby?”', answer: 'No, they do not. (No, they don’t.)', explanation: 'Use do in the short answer because the question begins with do.' },
  },
  {
    tip: 'Check the subject and the helper before choosing the verb. A question with does and a negative with does not both take the base form.',
    example: 'Does the train stop here? It does not stop here on holidays.',
    practice: { question: 'Choose the correct pair: ___ your sister ___ (need / needs) a ticket?', answer: 'Does your sister need a ticket?', explanation: 'Does agrees with the singular subject; the main verb stays in its base form.' },
  },
  {
    tip: 'Usually drop a silent final e before -ing (make → making), double a final consonant after a short stressed vowel (sit → sitting), and change -ie to -y (lie → lying).',
    example: 'I am making tea while my little brother is sitting at the table.',
    practice: { question: 'Write the -ing form and complete: The cat is ___ (lie) in the sun.', answer: 'The cat is lying in the sun.', explanation: 'Change -ie to -y before adding -ing: lie becomes lying.' },
  },
  {
    tip: 'Words such as usually, every week, and often often point to a routine. Words such as now, at the moment, and this week often point to an ongoing or temporary action.',
    example: 'Rohan usually walks to work, but this week he is riding his bicycle.',
    practice: { question: 'Complete: We ___ (visit) our grandparents every month, but today we ___ (call) them.', answer: 'We visit our grandparents every month, but today we are calling them.', explanation: 'Every month describes a routine; today describes what is happening on this occasion.' },
  },
  {
    tip: 'Do not add -ed to every verb: common irregular verbs have their own past forms. In past questions and negatives, use did + the base verb.',
    example: 'I bought fresh fruit, then I carried it home.',
    practice: { question: 'Correct the question: Did you went to the market?', answer: 'Did you go to the market?', explanation: 'After did, use the base form go, not the past form went.' },
  },
  {
    tip: 'Use was with I/he/she/it and were with we/you/they. In a sentence with when, the longer background action is often continuous and the interrupting event is simple past.',
    example: 'While I was watering the plants, my phone rang.',
    practice: { question: 'Complete: The students ___ (discuss) the answer when the bell rang.', answer: 'The students were discussing the answer when the bell rang.', explanation: 'The discussion was in progress; use were + discussing.' },
  },
  {
    tip: 'Will is common for a prediction, promise, offer, or decision made as you speak. For a plan already made, English also commonly uses am/is/are going to.',
    example: 'I will carry that box for you. We are going to paint the room this weekend.',
    practice: { question: 'You decide on the spot to answer a ringing phone. Complete: “I ___ get it.”', answer: 'I will get it.', explanation: 'Will naturally expresses a decision made at the moment of speaking.' },
  },
  {
    tip: 'The action is pictured as ongoing at a future time. Do not leave out be: the form is will be + verb-ing.',
    example: 'At 7 tomorrow morning, the volunteers will be setting up the stalls.',
    practice: { question: 'Correct the sentence: This evening, we will watching a film.', answer: 'This evening, we will be watching a film.', explanation: 'Future continuous requires will be before the -ing verb.' },
  },
  {
    tip: 'Use the simple past with a finished time such as yesterday or in 2022. The present perfect connects the past to now and normally does not name a finished past time.',
    example: 'I have tried kayaking, but I tried it for the first time last summer.',
    practice: { question: 'Choose the natural form: “I ___ (see) that play in 2021.”', answer: 'I saw that play in 2021.', explanation: 'In 2021 is a finished past time, so use the simple past.' },
  },
  {
    tip: 'Use for with a length of time (for two weeks) and since with the starting point (since Monday). Some state verbs, such as know, are usually not used in continuous forms.',
    example: 'We have been rehearsing for three days; the director has known the story for years.',
    practice: { question: 'Complete: She has been learning French ___ September.', answer: 'She has been learning French since September.', explanation: 'September is the starting point, so use since.' },
  },
  {
    tip: 'Past perfect is useful when the order might otherwise be unclear. The later past event can stay in the simple past.',
    example: 'After the rain had stopped, the children went outside.',
    practice: { question: 'Put the earlier event in past perfect: The shop ___ (close) before we arrived.', answer: 'The shop had closed before we arrived.', explanation: 'The closing happened before the later event, our arrival.' },
  },
  {
    tip: 'Use this form when the length or ongoing nature of the earlier activity matters. Use past perfect simple when you want to emphasize completion instead.',
    example: 'He had been painting all morning, so his clothes were covered in colour.',
    practice: { question: 'Complete: Before the guests arrived, we ___ (prepare) food for two hours.', answer: 'Before the guests arrived, we had been preparing food for two hours.', explanation: 'The duration leading up to a later past event is emphasized.' },
  },
  {
    tip: 'By + a future time gives a deadline or “no later than” point. The action is expected to be complete at or before that point.',
    example: 'By the end of the month, the team will have tested the new design.',
    practice: { question: 'Complete: By tomorrow morning, I ___ (read) the instructions.', answer: 'By tomorrow morning, I will have read the instructions.', explanation: 'Use will have plus the past participle for completion before a future deadline.' },
  },
  {
    tip: 'This form focuses on the duration up to a future point, not just completion. Keep the full sequence: will have been + verb-ing.',
    example: 'By noon, the crew will have been repairing the road for five hours.',
    practice: { question: 'Complete: By December, they ___ (run) the café for ten years.', answer: 'By December, they will have been running the café for ten years.', explanation: 'The activity’s duration is measured up to a future point.' },
  },
  {
    tip: 'When reviewing, first locate the time reference; then ask whether the action is usual, in progress, finished, or continuing for a duration. These clues help you choose the form.',
    example: 'She has finished the report, and now she is checking it before she sends it.',
    practice: { question: 'Complete: By the time the guests arrive, we ___ (prepare) everything.', answer: 'By the time the guests arrive, we will have prepared everything.', explanation: 'The preparation will be complete before a future event.' },
  },
  {
    tip: 'The passive is useful when the action or receiver matters more than who did it. Do not force a passive when there is no receiver (for example, “The baby slept”).',
    example: 'The storm damaged the roof. The roof was damaged during the storm.',
    practice: { question: 'Change to passive: The school will publish the timetable.', answer: 'The timetable will be published by the school.', explanation: 'Move the receiver to the subject position and use will be + past participle.' },
  },
  {
    tip: 'When the reporting verb is in the past, pronouns and verb tenses often shift to match the new point of view. If the reported fact is still true, keeping the original tense can also be appropriate.',
    example: '“Water boils at 100°C,” the teacher said. The teacher said that water boils at 100°C.',
    practice: { question: 'Report the request: “Please close the window,” Mina said to Lee.', answer: 'Mina asked Lee to close the window.', explanation: 'A polite command or request can be reported with asked + person + to + verb.' },
  },
  {
    tip: 'A modal does not take -s with he or she, and the next verb stays in its base form. For past ability, could is common; for strong rules, must or have to may be used.',
    example: 'You must wear a helmet here, but you can leave your bicycle by the entrance.',
    practice: { question: 'Complete with a modal of advice: You ___ check the address before sending the parcel.', answer: 'You should check the address before sending the parcel.', explanation: 'Should + base verb is a common way to give advice.' },
  },
  {
    tip: 'The if-clause usually does not take will. In the first conditional, use present simple after if and will in the likely result.',
    example: 'If you press this button, the screen lights up. If the traffic is clear, we will arrive early.',
    practice: { question: 'Correct the sentence: If she will call, I will answer.', answer: 'If she calls, I will answer.', explanation: 'Use the present simple in the if-clause, even when it refers to the future.' },
  },
  {
    tip: 'This form imagines a different past, so it is often used for regret or reflecting on a missed possibility. Neither clause describes what actually happened.',
    example: 'If the map had been clearer, we would have found the trail sooner.',
    practice: { question: 'Complete: If they ___ (book) earlier, they would have got better seats.', answer: 'If they had booked earlier, they would have got better seats.', explanation: 'The unreal past condition takes past perfect: had booked.' },
  },
  {
    tip: 'Identify the time in each half separately: a past perfect if-clause can describe an unreal past cause, while would + base verb describes its present result.',
    example: 'If I had brought my glasses, I could read the sign now.',
    practice: { question: 'Complete: If we had saved more, we ___ (own) a larger home now.', answer: 'If we had saved more, we would own a larger home now.', explanation: 'The past condition is linked to an imagined present result.' },
  },
  {
    tip: 'Learn common verb patterns together: enjoy + gerund, decide + infinitive. With some verbs, changing the pattern can change the meaning (remember doing vs remember to do).',
    example: 'Please remember to lock the door; I remember locking it last night.',
    practice: { question: 'Complete: He avoided ___ (answer) the difficult question.', answer: 'He avoided answering the difficult question.', explanation: 'Avoid is followed by a gerund.' },
  },
  {
    tip: 'Preposition choice depends on the relationship being expressed, and some combinations are fixed (for example, interested in). Learn common phrases together and check the meaning in context.',
    example: 'I am interested in the course, and I will apply for it on Friday.',
    practice: { question: 'Complete: The children arrived ___ the station ___ 4:30.', answer: 'The children arrived at the station at 4:30.', explanation: 'Use at for a specific location such as a station and for an exact time.' },
  },
]

export default lessonExtensions
