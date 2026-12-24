const lessonDetails = [
  {
    hindiSummary: 'रोज़ की आदत, दिनचर्या और सामान्य सत्य के लिए Simple Present का उपयोग करें। He, she, it के साथ क्रिया में s या es जुड़ता है।',
    useCases: ['Daily routines and repeated actions: I leave for work at eight.', 'Facts and general truths: Water boils at 100°C.', 'Schedules: The library closes at six.'],
    patterns: [
      { label: 'Positive', pattern: 'I / we / you / they + V1; he / she / it + V1-s/es', example: 'Nina reads before bed.' },
      { label: 'Negative', pattern: 'Subject + do/does not + V1', example: 'Nina does not read in the morning.' },
      { label: 'Question', pattern: 'Do/Does + subject + V1 ...?', example: 'Does Nina read every night?' },
    ],
    practice: [
      { question: 'Complete: My uncle ___ (repair) bicycles on weekends.', answer: 'My uncle repairs bicycles on weekends.', explanation: 'My uncle is singular, so repair takes -s.' },
      { question: 'Make a question: The class begins at nine.', answer: 'Does the class begin at nine?', explanation: 'Use does with the singular subject, then the base verb begin.' },
    ],
  },
  {
    hindiSummary: 'रोज़ न होने वाले काम बताने के लिए do not या does not लगाएँ। Does not के बाद मुख्य क्रिया का मूल रूप रखें।',
    useCases: ['Use do not/don’t with I, we, you, and they.', 'Use does not/doesn’t with he, she, it, or one person’s name.', 'Use the base verb after both helpers.'],
    patterns: [
      { label: 'I / we / you / they', pattern: 'Subject + do not + V1', example: 'They do not eat meat.' },
      { label: 'He / she / it', pattern: 'Subject + does not + V1', example: 'Meera does not eat meat.' },
      { label: 'Common mistake', pattern: 'doesn’t + V1 (not V1-s)', example: 'He doesn’t drive. ✓  He doesn’t drives. ✗' },
    ],
    practice: [
      { question: 'Make negative: I take sugar in my tea.', answer: 'I do not take sugar in my tea.', explanation: 'Use do not with I; take remains in its base form.' },
      { question: 'Correct: Ritu doesn’t likes loud music.', answer: 'Ritu doesn’t like loud music.', explanation: 'The s is already in doesn’t, so use the base verb like.' },
    ],
  },
  {
    hindiSummary: 'Simple Present में सवाल बनाने के लिए Do या Does को subject से पहले रखें। इसके बाद मुख्य क्रिया का मूल रूप आता है।',
    useCases: ['Ask about habits: Do you walk to school?', 'Ask about facts: Does the shop sell notebooks?', 'Add a question word after do/does for what, where, when, why, or how questions.'],
    patterns: [
      { label: 'Do question', pattern: 'Do + I/we/you/they + V1 ...?', example: 'Do your cousins live nearby?' },
      { label: 'Does question', pattern: 'Does + he/she/it/name + V1 ...?', example: 'Does Arjun speak English?' },
      { label: 'WH-question', pattern: 'WH-word + do/does + subject + V1 ...?', example: 'Where does Arjun work?' },
    ],
    practice: [
      { question: 'Ask where Leena studies.', answer: 'Where does Leena study?', explanation: 'Use does before the subject and keep study in its base form.' },
      { question: 'Give a short answer: “Do your friends play chess?” (yes)', answer: 'Yes, they do.', explanation: 'Short answers repeat the helper do, not the main verb.' },
    ],
  },
  {
    hindiSummary: 'Positive, negative और question forms को मिलाकर अभ्यास करें। पहले subject पहचानें, फिर सही helper और verb form चुनें।',
    useCases: ['Use positives for routines, negatives for routines that do not happen, and questions to ask about them.', 'Check whether the subject is singular or plural.', 'With does/doesn’t, the main verb always stays in its base form.'],
    patterns: [
      { label: 'Positive', pattern: 'She + V1-s/es', example: 'She catches the bus.' },
      { label: 'Negative', pattern: 'She + doesn’t + V1', example: 'She doesn’t catch the bus on Sundays.' },
      { label: 'Question', pattern: 'Does + she + V1 ...?', example: 'Does she catch the bus every day?' },
    ],
    practice: [
      { question: 'Correct: Does your brother works here?', answer: 'Does your brother work here?', explanation: 'After does, use the base verb work.' },
      { question: 'Translate: “वह रोज़ कॉफी नहीं पीती।”', answer: 'She does not drink coffee every day.', explanation: 'She takes does not; the main verb is drink.' },
    ],
  },
  {
    hindiSummary: 'अभी चल रहे या कुछ समय के लिए जारी कामों के लिए am, is या are के साथ verb-ing लगाएँ।',
    useCases: ['An action happening now: I am speaking to you.', 'A temporary situation around now: She is staying with her aunt this week.', 'A near-future arrangement: We are meeting the teacher tomorrow.'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + am/is/are + V-ing', example: 'I am waiting; she is reading; they are talking.' },
      { label: 'Negative', pattern: 'Subject + am/is/are + not + V-ing', example: 'They are not waiting outside.' },
      { label: 'Question', pattern: 'Am/Is/Are + subject + V-ing ...?', example: 'Are they waiting outside?' },
    ],
    practice: [
      { question: 'Make negative: Rohan is carrying the boxes.', answer: 'Rohan is not carrying the boxes.', explanation: 'Put not after is and before carrying.' },
      { question: 'Complete: ___ the students ___ (prepare) for the test now?', answer: 'Are the students preparing for the test now?', explanation: 'Use are with the plural subject, then the -ing form.' },
    ],
  },
  {
    hindiSummary: 'Simple Present आदत या routine बताता है; Present Continuous अभी हो रहे या अस्थायी काम को दिखाता है।',
    useCases: ['Routine or repeated action: I take the bus every day.', 'Action happening now: I am taking the bus today.', 'Temporary situations can use the continuous even when they are not happening at this exact second.'],
    patterns: [
      { label: 'Routine', pattern: 'Subject + simple-present verb', example: 'She works at the clinic every weekday.' },
      { label: 'Now / temporary', pattern: 'Subject + am/is/are + V-ing', example: 'She is working at another clinic this month.' },
      { label: 'Contrast', pattern: 'Routine clue vs current/temporary clue', example: 'Usually I cook; tonight I am ordering dinner.' },
    ],
    practice: [
      { question: 'Complete: He usually ___ (cycle) to work, but today he ___ (take) a taxi.', answer: 'He usually cycles to work, but today he is taking a taxi.', explanation: 'Usually signals a habit; today describes this temporary occasion.' },
      { question: 'Choose: Be quiet! The baby (sleeps / is sleeping).', answer: 'is sleeping', explanation: 'Be quiet! indicates what is happening now.' },
    ],
  },
  {
    hindiSummary: 'भूतकाल में पूरा हो चुका काम Simple Past से बताएँ। नियमित क्रिया में प्रायः ed जुड़ता है; कई सामान्य क्रियाओं के रूप बदलते हैं।',
    useCases: ['A finished event at a finished time: We arrived yesterday.', 'A sequence of completed past events: She opened the door and walked in.', 'Past questions and negatives use did + the base verb.'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + V2', example: 'Mina wrote a letter.' },
      { label: 'Negative', pattern: 'Subject + did not + V1', example: 'Mina did not write an email.' },
      { label: 'Question', pattern: 'Did + subject + V1 ...?', example: 'Did Mina write to you?' },
    ],
    practice: [
      { question: 'Complete: We ___ (choose) the blue curtains last week.', answer: 'We chose the blue curtains last week.', explanation: 'Choose is irregular: choose–chose–chosen.' },
      { question: 'Correct: They didn’t saw the sign.', answer: 'They didn’t see the sign.', explanation: 'After didn’t, use the base form see.' },
    ],
  },
  {
    hindiSummary: 'भूतकाल के किसी समय पर जारी काम के लिए was या were के साथ verb-ing का उपयोग करें।',
    useCases: ['An action in progress at a past time: At noon, I was studying.', 'Background action interrupted by a shorter event: We were eating when the phone rang.', 'Two actions happening at the same time: She was reading while I was cooking.'],
    patterns: [
      { label: 'Positive', pattern: 'I/he/she/it + was + V-ing; we/you/they + were + V-ing', example: 'I was reading; they were listening.' },
      { label: 'Negative', pattern: 'Subject + was/were + not + V-ing', example: 'They were not listening.' },
      { label: 'Question', pattern: 'Was/Were + subject + V-ing ...?', example: 'Were they listening?' },
    ],
    practice: [
      { question: 'Complete: While I ___ (cook), my sister ___ (set) the table.', answer: 'While I was cooking, my sister was setting the table.', explanation: 'Both actions were in progress at the same time in the past.' },
      { question: 'Ask about the activity: “You were waiting at six.”', answer: 'Were you waiting at six?', explanation: 'Move were before the subject to make a question.' },
    ],
  },
  {
    hindiSummary: 'भविष्य के अनुमान, वादे, प्रस्ताव और उसी समय लिए गए निर्णयों के लिए will + verb का मूल रूप उपयोग करें।',
    useCases: ['Predictions: I think the game will be exciting.', 'Promises or offers: I will help you carry that.', 'A decision made now: The phone is ringing; I will answer it.'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + will + V1', example: 'She will call after class.' },
      { label: 'Negative', pattern: 'Subject + will not/won’t + V1', example: 'She won’t forget the appointment.' },
      { label: 'Question', pattern: 'Will + subject + V1 ...?', example: 'Will she call after class?' },
    ],
    practice: [
      { question: 'Make negative: I will forget your birthday.', answer: 'I will not forget your birthday.', explanation: 'Put not after will; the verb stays in its base form.' },
      { question: 'Ask about tomorrow: “They will arrive tomorrow.”', answer: 'Will they arrive tomorrow?', explanation: 'Start a will-question with will, followed by the subject and base verb.' },
    ],
  },
  {
    hindiSummary: 'भविष्य के किसी निश्चित समय पर जारी रहने वाले काम के लिए will be + verb-ing का उपयोग करें।',
    useCases: ['An action in progress at a future time: At eight, I will be driving.', 'A future activity expected as part of a routine: This time tomorrow, we will be flying.', 'Use simple future for the event/decision itself and future continuous for its ongoing action.'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + will be + V-ing', example: 'At noon, he will be meeting the client.' },
      { label: 'Negative', pattern: 'Subject + will not be + V-ing', example: 'He will not be meeting the client at noon.' },
      { label: 'Question', pattern: 'Will + subject + be + V-ing ...?', example: 'Will he be meeting the client at noon?' },
    ],
    practice: [
      { question: 'Complete: At this time tomorrow, we ___ (travel) to Jaipur.', answer: 'At this time tomorrow, we will be travelling to Jaipur.', explanation: 'Use will be plus the -ing form for an action in progress at a future time.' },
      { question: 'Correct: She will be work at 9 a.m.', answer: 'She will be working at 9 a.m.', explanation: 'Future continuous needs the -ing form after will be.' },
    ],
  },
  {
    hindiSummary: 'Present Perfect में have/has और V3 आता है। बीते काम का वर्तमान परिणाम, अनुभव या अभी तक की उपलब्धि बताने में इसका उपयोग करें।',
    useCases: ['A past action with a present result: I have lost my keys (I cannot find them now).', 'Life experience without naming a finished time: She has visited Goa.', 'A state/action continuing until now often uses since/for; some verbs are not normally continuous.'],
    patterns: [
      { label: 'Positive', pattern: 'I/we/you/they + have + V3; he/she/it + has + V3', example: 'They have finished; Anil has finished.' },
      { label: 'Negative', pattern: 'Subject + have/has not + V3', example: 'Anil has not finished yet.' },
      { label: 'Question', pattern: 'Have/Has + subject + V3 ...?', example: 'Has Anil finished yet?' },
    ],
    practice: [
      { question: 'Complete: I ___ never ___ (ride) a horse.', answer: 'I have never ridden a horse.', explanation: 'Use have with I and the past participle ridden.' },
      { question: 'Correct: Has she wrote the email?', answer: 'Has she written the email?', explanation: 'Present perfect uses V3; write–wrote–written.' },
    ],
  },
  {
    hindiSummary: 'भूतकाल में शुरू होकर अब तक जारी काम और उसकी अवधि बताने के लिए has/have been + verb-ing लगाएँ। Since शुरुआत और for अवधि बताता है।',
    useCases: ['An activity continuing until now: I have been waiting for an hour.', 'Emphasize the duration or repeated activity: She has been practising all week.', 'Use since with a starting point and for with a length of time.'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + has/have been + V-ing', example: 'He has been studying since noon.' },
      { label: 'Negative', pattern: 'Subject + has/have not been + V-ing', example: 'He has not been studying today.' },
      { label: 'Question', pattern: 'Has/Have + subject + been + V-ing ...?', example: 'Have you been studying for long?' },
      { label: 'Since / for', pattern: 'since + starting point; for + duration', example: 'since Monday; for three days' },
    ],
    practice: [
      { question: 'Complete: We ___ ___ (wait) here ___ half past two.', answer: 'We have been waiting here since half past two.', explanation: 'Use have been + waiting; half past two is a starting point, so use since.' },
      { question: 'Choose: She has been painting (since / for) three hours.', answer: 'for', explanation: 'Three hours is a duration; use for.' },
    ],
  },
  {
    hindiSummary: 'भूतकाल के दो कामों में जो काम पहले पूरा हुआ था, उसे Past Perfect (had + V3) से दिखाएँ।',
    useCases: ['Show which of two past actions happened first: The train had left before we arrived.', 'Explain a past result: She was tired because she had slept poorly.', 'All subjects use had; the main verb is its past participle (V3).'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + had + V3', example: 'They had eaten before the film began.' },
      { label: 'Negative', pattern: 'Subject + had not + V3', example: 'They had not eaten before the film began.' },
      { label: 'Question', pattern: 'Had + subject + V3 ...?', example: 'Had they eaten before the film began?' },
    ],
    practice: [
      { question: 'Complete: The guests ___ already ___ (leave) when we arrived.', answer: 'The guests had already left when we arrived.', explanation: 'Leaving happened before our arrival; use had + V3.' },
      { question: 'Make a question: You had seen the message.', answer: 'Had you seen the message?', explanation: 'Move had before the subject; keep the V3 form seen.' },
    ],
  },
  {
    hindiSummary: 'Past Perfect Continuous में had been + verb-ing आता है। भूतकाल के दूसरे समय तक जारी रही गतिविधि की अवधि या निरंतरता पर ज़ोर दें।',
    useCases: ['An ongoing activity before another past event: We had been walking before it rained.', 'Explain a past condition or result: He was tired because he had been working.', 'Use since for a starting point and for for a duration.'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + had been + V-ing', example: 'I had been reading for an hour.' },
      { label: 'Negative', pattern: 'Subject + had not been + V-ing', example: 'I had not been reading long.' },
      { label: 'Question', pattern: 'Had + subject + been + V-ing ...?', example: 'Had you been reading before I called?' },
    ],
    practice: [
      { question: 'Complete: She was tired because she ___ ___ (travel) all night.', answer: 'She was tired because she had been travelling all night.', explanation: 'The travelling continued for a period before the past result.' },
      { question: 'Choose: They had been waiting (since / for) two hours.', answer: 'for', explanation: 'Two hours is a duration; use for.' },
    ],
  },
  {
    hindiSummary: 'Future Perfect में will have + V3 आता है। भविष्य के किसी तय समय या घटना से पहले पूरा हो जाने वाला काम बताएँ।',
    useCases: ['Completion by a deadline: We will have finished by Friday.', 'An action completed before another future event: She will have left before sunset.', 'By introduces a deadline; before introduces an earlier-than time/event.'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + will have + V3', example: 'I will have sent the form by noon.' },
      { label: 'Negative', pattern: 'Subject + will not have + V3', example: 'I will not have sent it by noon.' },
      { label: 'Question', pattern: 'Will + subject + have + V3 ...?', example: 'Will you have sent it by noon?' },
    ],
    practice: [
      { question: 'Complete: By next week, they ___ ___ (finish) the repairs.', answer: 'By next week, they will have finished the repairs.', explanation: 'Use will have plus V3 for completion before a future deadline.' },
      { question: 'Correct: Will he has reached home by six?', answer: 'Will he have reached home by six?', explanation: 'After will, use have, not has.' },
    ],
  },
  {
    hindiSummary: 'Future Perfect Continuous में will have been + verb-ing आता है। भविष्य के किसी समय तक काम कितनी अवधि से जारी होगा, यह बताता है।',
    useCases: ['Emphasize duration up to a future point: By June, I will have been teaching for ten years.', 'Use for with a duration and since with its starting point.', 'Compare with future perfect simple: continuous stresses duration; perfect simple stresses completion/result.'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + will have been + V-ing', example: 'By noon, she will have been working for four hours.' },
      { label: 'Negative', pattern: 'Subject + will not have been + V-ing', example: 'She will not have been working long.' },
      { label: 'Question', pattern: 'Will + subject + have been + V-ing ...?', example: 'Will she have been working for four hours?' },
    ],
    practice: [
      { question: 'Complete: By August, I ___ ___ ___ (study) here for a year.', answer: 'By August, I will have been studying here for a year.', explanation: 'Use will have been + V-ing to emphasize the duration up to August.' },
      { question: 'Complete: By 5 p.m., he will have been driving ___ six hours.', answer: 'By 5 p.m., he will have been driving for six hours.', explanation: 'Six hours is a duration; use for.' },
    ],
  },
  {
    hindiSummary: 'बारहों tenses पहचानने के लिए पहले समय (present/past/future) और फिर काम का रूप (simple/continuous/perfect/perfect continuous) पहचानें।',
    useCases: ['Simple: routines, facts, or completed events.', 'Continuous: action in progress at a reference time.', 'Perfect: completion before or connection to a reference time; perfect continuous emphasizes duration.'],
    patterns: [
      { label: 'Present simple', pattern: 'V1 (he/she/it: V1-s/es)', example: 'I work.' },
      { label: 'Present continuous', pattern: 'am/is/are + V-ing', example: 'I am working.' },
      { label: 'Present perfect', pattern: 'have/has + V3', example: 'I have worked.' },
      { label: 'Present perfect continuous', pattern: 'have/has been + V-ing', example: 'I have been working.' },
      { label: 'Past simple', pattern: 'V2', example: 'I worked.' },
      { label: 'Past continuous', pattern: 'was/were + V-ing', example: 'I was working.' },
      { label: 'Past perfect', pattern: 'had + V3', example: 'I had worked.' },
      { label: 'Past perfect continuous', pattern: 'had been + V-ing', example: 'I had been working.' },
      { label: 'Future simple', pattern: 'will + V1', example: 'I will work.' },
      { label: 'Future continuous', pattern: 'will be + V-ing', example: 'I will be working.' },
      { label: 'Future perfect', pattern: 'will have + V3', example: 'I will have worked.' },
      { label: 'Future perfect continuous', pattern: 'will have been + V-ing', example: 'I will have been working.' },
      { label: 'Make negatives', pattern: 'Put not after the first helper; simple present/past use do/does/did + V1.', example: 'She is not working. / She does not work.' },
      { label: 'Make questions', pattern: 'Move the first helper before the subject; use do/does/did when a simple tense has no helper.', example: 'Are they working? / Do they work?' },
    ],
    practice: [
      { question: 'Name the tense: “By Friday, she will have completed the course.”', answer: 'Future perfect.', explanation: 'The structure will have + V3 shows completion before a future deadline.' },
      { question: 'Correct: “They was playing when I arrived.”', answer: 'They were playing when I arrived.', explanation: 'Use were with they in the past continuous.' },
    ],
  },
  {
    hindiSummary: 'Active Voice में subject काम करता है। Passive Voice में काम पाने वाली वस्तु/व्यक्ति पर ज़ोर होता है; passive बनाने के लिए object और V3 चाहिए।',
    useCases: ['Choose active voice when the doer is important or you want a direct sentence.', 'Choose passive when the receiver/result matters more or the doer is unknown.', 'Only verbs with an object can normally form a passive; the by-phrase is optional when the doer is unimportant.'],
    patterns: [
      { label: 'Active', pattern: 'Doer + verb + object', example: 'The team checks the equipment.' },
      { label: 'Present passive', pattern: 'Object + am/is/are + V3', example: 'The equipment is checked (by the team).' },
      { label: 'Continuous / perfect passive', pattern: 'am/is/are being + V3 · has/have been + V3', example: 'The equipment is being checked. The report has been signed.' },
      { label: 'Past / future passive', pattern: 'was/were + V3 · had been + V3 · will be + V3', example: 'The gate was repaired. The letter had been sent. The results will be announced.' },
      { label: 'Negative passive', pattern: 'Put not after the first helper', example: 'The rope is not being inspected. The report has not been approved.' },
      { label: 'Passive question', pattern: 'Move the first helper before the receiver', example: 'Has the report been approved? Will the results be announced?' },
    ],
    practice: [
      { question: 'Change to passive: “The mechanic is repairing the engine.”', answer: 'The engine is being repaired by the mechanic.', explanation: 'Present continuous passive uses is being + V3.' },
      { question: 'Can “The baby slept” be changed to a normal passive?', answer: 'No. “Sleep” has no object here, so there is no receiver to become the passive subject.', explanation: 'A passive normally needs an object in the active sentence.' },
    ],
  },
  {
    hindiSummary: 'Direct Speech में बोले गए ठीक शब्द quotation marks में आते हैं। Indirect Speech में बात बताई जाती है; pronoun, tense और समय के शब्द संदर्भ के अनुसार बदल सकते हैं।',
    useCases: ['Use direct speech to quote exact words.', 'Use reported statements with said (that) or told + listener (that).', 'Report yes/no questions with if/whether; report WH-questions with the question word and normal subject–verb order.', 'Report requests/commands with asked/told + person + (not) to + verb.'],
    patterns: [
      { label: 'Statement', pattern: 'said (that) + reported clause', example: '“I am ready.” → She said (that) she was ready.' },
      { label: 'Common backshift', pattern: 'am/is → was; are → were; V1/V1-s → V2; was/were + V-ing → was/were + V-ing; V2 → had + V3; have/has + V3 → had + V3; will → would; can → could', example: '“I went.” → She said she had gone. / “I have finished.” → She said she had finished.' },
      { label: 'Pronouns and time words', pattern: 'Change them to match who is reporting and when: I/my/you; now/then; today/that day; tomorrow/the next day; here/there.', example: '“I will call tomorrow.” → He said he would call the next day.' },
      { label: 'Yes/no question', pattern: 'asked + if/whether + subject + verb', example: '“Are you free?” → She asked if I was free.' },
      { label: 'WH-question / request', pattern: 'asked + WH-word + subject + verb · asked/told + person + to + V1', example: '“Where do you live?” → He asked where I lived.' },
    ],
    practice: [
      { question: 'Report: Nila said, “I have finished my work.”', answer: 'Nila said that she had finished her work.', explanation: 'Change I to she and, with past said, have finished commonly backshifts to had finished.' },
      { question: 'Report the question: “Where are you going?” he asked me.', answer: 'He asked me where I was going.', explanation: 'Keep normal statement word order after where; do not use “where was I going.”' },
    ],
  },
  {
    hindiSummary: 'Modal verbs ability, permission, advice, possibility और ज़रूरत जैसे अर्थ बताते हैं। Modal के बाद मुख्य क्रिया का मूल रूप आता है।',
    useCases: ['Ability: can; past/general ability or polite request: could.', 'Permission or possibility: may; less-certain possibility: might.', 'Advice: should; strong necessity/rule: must; polite request or preference: would.'],
    patterns: [
      { label: 'Positive', pattern: 'Subject + modal + V1', example: 'She can swim. You should rest.' },
      { label: 'Negative', pattern: 'Subject + modal + not + V1', example: 'You must not enter this area.' },
      { label: 'Question', pattern: 'Modal + subject + V1 ...?', example: 'Could you check this report?' },
      { label: 'Useful meanings', pattern: 'can/could = ability/request · may/might = permission/possibility · should = advice · must = necessity · would = polite request/preference', example: 'May I come in? It might rain. I would like some water.' },
    ],
    practice: [
      { question: 'Choose advice: “You ___ wear a helmet while cycling.”', answer: 'You should wear a helmet while cycling.', explanation: 'Should gives advice; wear remains the base verb.' },
      { question: 'Make a polite request with could: “You check this form.”', answer: 'Could you check this form, please?', explanation: 'Put could before the subject and use the base verb check.' },
    ],
  },
  {
    hindiSummary: 'First Conditional वास्तविक भविष्य की संभावना बताता है; Second Conditional काल्पनिक या कम संभावित स्थिति बताता है। If-clause में सामान्यतः will नहीं आता।',
    useCases: ['First: a real possible future condition and result.', 'Second: an imagined/unlikely present or future situation.', 'The if-clause can come first or second; add a comma when it comes first.'],
    patterns: [
      { label: 'First conditional', pattern: 'If + present simple, will + V1', example: 'If it rains, we will stay inside.' },
      { label: 'Second conditional', pattern: 'If + past simple, would + V1', example: 'If I had more time, I would learn guitar.' },
      { label: 'Avoid', pattern: 'Do not normally put will in the if-clause', example: 'If she calls, I will answer. ✓ · If she will call, I will answer. ✗' },
    ],
    practice: [
      { question: 'Complete the real possibility: If the weather ___ (improve), we ___ (go) for a walk.', answer: 'If the weather improves, we will go for a walk.', explanation: 'First conditional uses present simple after if and will in the result.' },
      { question: 'Complete the imagined situation: If I ___ (be) the coach, I ___ (choose) Maya.', answer: 'If I were the coach, I would choose Maya.', explanation: 'Use past form in the if-clause and would + base verb in the result.' },
    ],
  },
  {
    hindiSummary: 'Third Conditional ऐसे भूतकाल की कल्पना करता है जो वास्तव में नहीं हुआ और उसका भी काल्पनिक परिणाम बताता है।',
    useCases: ['Reflect on an unreal past condition and its unreal past result.', 'The condition uses past perfect; the result uses would have + V3.', 'Either clause can come first; use a comma when the if-clause comes first.'],
    patterns: [
      { label: 'Condition', pattern: 'If + subject + had + V3', example: 'If we had left earlier ...' },
      { label: 'Result', pattern: 'Subject + would have + V3', example: '... we would have caught the train.' },
      { label: 'Full sentence', pattern: 'If + past perfect, would have + V3', example: 'If we had left earlier, we would have caught the train.' },
    ],
    practice: [
      { question: 'Complete: If I had checked the map, I ___ (not / get) lost.', answer: 'If I had checked the map, I would not have got lost.', explanation: 'The result uses would not have + past participle.' },
      { question: 'Correct: “If she would have called, I would have answered.”', answer: 'If she had called, I would have answered.', explanation: 'Use past perfect in the if-clause, not would have.' },
    ],
  },
  {
    hindiSummary: 'Mixed Conditional में condition और result अलग-अलग समय के होते हैं। Faster के इस पाठ में मुख्य रूप past की condition और present का result है।',
    useCases: ['Past cause → present result: something earlier would change the situation now.', 'Present condition → past result is another possible mixed pattern.', 'Use time clues such as now/today to check which time the result describes.'],
    patterns: [
      { label: 'Past → present', pattern: 'If + had + V3, would + V1 (now)', example: 'If I had saved more, I would own a bicycle now.' },
      { label: 'Present → past', pattern: 'If + past simple, would have + V3', example: 'If she were more careful, she would not have lost the key.' },
      { label: 'Contrast with third conditional', pattern: 'Third: past condition + past result · Mixed: condition and result refer to different times', example: 'If I had studied, I would have passed. / If I had studied, I would have a better job now.' },
    ],
    practice: [
      { question: 'Complete: If he had brought his glasses, he ___ (read) the sign now.', answer: 'If he had brought his glasses, he would read the sign now.', explanation: 'The unreal condition is past; the result is present.' },
      { question: 'Choose the correct result: If I were less forgetful, I (would call / would have called) you yesterday.', answer: 'If I were less forgetful, I would have called you yesterday.', explanation: 'A present trait is linked to an imagined past result.' },
    ],
  },
  {
    hindiSummary: 'Gerund verb-ing का noun जैसा उपयोग है; infinitive में to + verb का मूल रूप आता है। कौन-सा रूप आएगा, यह अक्सर उससे पहले वाली क्रिया तय करती है।',
    useCases: ['Common gerund verbs: enjoy, avoid, finish, suggest.', 'Common infinitive verbs: want, need, decide, hope, plan.', 'Some verbs allow both forms; with remember/stop, the meaning can change.'],
    patterns: [
      { label: 'Gerund', pattern: 'verb + V-ing', example: 'They enjoy hiking.' },
      { label: 'Infinitive', pattern: 'verb + to + V1', example: 'They plan to hike tomorrow.' },
      { label: 'Meaning contrast', pattern: 'remember doing = recall a past action · remember to do = not forget a task', example: 'I remember locking the door. / Remember to lock the door.' },
    ],
    practice: [
      { question: 'Complete: We decided ___ (take) the earlier train.', answer: 'We decided to take the earlier train.', explanation: 'Decide is followed by to + base verb.' },
      { question: 'Explain the form: “Please remember to call.”', answer: 'Use to call because it means do not forget a future task.', explanation: 'Remember + infinitive refers to a task that still needs to be done.' },
    ],
  },
  {
    hindiSummary: 'Prepositions जगह, समय, दिशा, स्रोत और साधन का संबंध बताते हैं। In, on, at, to, from और by के सामान्य उपयोग अलग-अलग याद रखें।',
    useCases: ['Time: in a month/year/part of day; on a day/date; at an exact time.', 'Place: in an area/enclosed space; on a surface; at a specific point.', 'Direction/source: to = destination, from = starting point/origin.', 'Method/deadline/agent: by train, by six, written by the author.'],
    patterns: [
      { label: 'IN / ON / AT (time)', pattern: 'in June / on Monday / at 5 p.m.', example: 'The exam is on Tuesday at 9 a.m.' },
      { label: 'IN / ON / AT (place)', pattern: 'in Mumbai / on the shelf / at the station', example: 'My bag is on the chair at the office.' },
      { label: 'TO / FROM', pattern: 'go to a destination · come from an origin', example: 'We travelled from Pune to Nashik.' },
      { label: 'BY', pattern: 'transport / deadline / agent', example: 'She came by bus; finish it by Friday; painted by hand.' },
    ],
    practice: [
      { question: 'Complete: The workshop is ___ Thursday ___ 10 a.m.', answer: 'The workshop is on Thursday at 10 a.m.', explanation: 'Use on for a day and at for an exact time.' },
      { question: 'Complete: We travelled ___ Delhi ___ Jaipur ___ train.', answer: 'We travelled from Delhi to Jaipur by train.', explanation: 'From marks the origin, to the destination, and by the transport method.' },
    ],
  },
]

export default lessonDetails
