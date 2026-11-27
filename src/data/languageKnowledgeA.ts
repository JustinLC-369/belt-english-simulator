import type { Question } from '../types';

export const languageKnowledgeA: Question[] = [
  /* ---------------------------------------------------------------- */
  /* Present, past and future tenses                                   */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-001",
    section: "language",
    level: "A1",
    topic: "Present, past and future tenses",
    format: "sentence-completion",
    prompt: "Our office ____ at 9 a.m. every day.",
    options: ["opens", "open", "opening", "are opening"],
    answer: 0,
    explanation:
      "The present simple describes routines and timetables, and a third-person singular subject ('our office') takes the -s form. 'Open' lacks the -s ending, and 'are opening' is both plural and continuous.",
  },
  {
    id: "lk-002",
    section: "language",
    level: "A1",
    topic: "Present, past and future tenses",
    format: "sentence-completion",
    prompt: "Please be quiet – Maria ____ to a customer on the phone right now.",
    options: ["talks", "is talking", "talk", "is talk"],
    answer: 1,
    explanation:
      "An action in progress at the moment of speaking ('right now') takes the present continuous: is + -ing. 'Talks' is present simple, which is used for habits and routines, not for what is happening at this moment.",
  },
  {
    id: "lk-003",
    section: "language",
    level: "A2",
    topic: "Present, past and future tenses",
    format: "sentence-completion",
    prompt: "Last year the company ____ a new warehouse near the airport.",
    options: ["opens", "has opened", "opened", "open"],
    answer: 2,
    explanation:
      "A finished time expression such as 'last year' requires the past simple. 'Has opened' (present perfect) cannot be used with a specific finished past time.",
  },
  {
    id: "lk-004",
    section: "language",
    level: "B1",
    topic: "Present, past and future tenses",
    format: "sentence-completion",
    prompt: "I ____ the sales report when the power suddenly went off.",
    options: ["wrote", "have written", "am writing", "was writing"],
    answer: 3,
    explanation:
      "The past continuous describes a longer action in progress that was interrupted by a shorter past simple action ('went off'). 'Wrote' would present the writing as a completed action rather than one in progress at that moment.",
  },
  {
    id: "lk-005",
    section: "language",
    level: "B2",
    topic: "Present, past and future tenses",
    format: "sentence-completion",
    prompt:
      "By the time the auditors arrive next Monday, we ____ the bank reconciliation, so there should be nothing left to query.",
    options: ["will finish", "are finishing", "will have finished", "had finished"],
    answer: 2,
    explanation:
      "'By the time' plus a future reference point requires the future perfect to show that the action will be complete before that point. 'Will finish' simply places the action in the future without showing that it is completed beforehand.",
  },
  {
    id: "lk-006",
    section: "language",
    level: "C1",
    topic: "Present, past and future tenses",
    format: "sentence-completion",
    prompt:
      "When the shares were floated in 2019, nobody imagined that within three years the company ____ taken private again.",
    options: ["would be", "will be", "was", "had been"],
    answer: 0,
    explanation:
      "In a past narrative, 'would' expresses a future seen from a past point (the future in the past). 'Will be' does not shift to match the past-tense frame, and 'had been' would wrongly place the buy-out before the flotation.",
  },

  /* ---------------------------------------------------------------- */
  /* Present perfect and past perfect                                  */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-007",
    section: "language",
    level: "A2",
    topic: "Present perfect and past perfect",
    format: "sentence-completion",
    prompt: "Tom ____ in the accounts department since 2020.",
    options: ["works", "is working", "worked", "has worked"],
    answer: 3,
    explanation:
      "'Since' with a starting point describes a situation that began in the past and continues now, which requires the present perfect. 'Works' and 'is working' cannot combine with 'since 2020', and 'worked' suggests he no longer has the job.",
  },
  {
    id: "lk-008",
    section: "language",
    level: "B1",
    topic: "Present perfect and past perfect",
    format: "sentence-completion",
    prompt: "This is the first time the company ____ a loss in its forty-year history.",
    options: ["reports", "has reported", "had reported", "is reporting"],
    answer: 1,
    explanation:
      "After 'This is the first time...' we use the present perfect to connect a past event with the present. 'Had reported' would only be correct after a past frame such as 'That was the first time...'.",
  },
  {
    id: "lk-009",
    section: "language",
    level: "B1+",
    topic: "Present perfect and past perfect",
    format: "sentence-completion",
    prompt:
      "When I got to the meeting room, the presentation ____ – I had missed the first ten minutes.",
    options: ["has already started", "had already started", "was already starting", "already starts"],
    answer: 1,
    explanation:
      "The past perfect shows that one past action (the start of the presentation) happened before another past action (my arrival). 'Was already starting' contradicts the second half of the sentence, which says ten minutes had already been missed.",
  },
  {
    id: "lk-010",
    section: "language",
    level: "B2",
    topic: "Present perfect and past perfect",
    format: "sentence-completion",
    prompt: "The CFO ____ the board about the cash-flow problem long before the auditors raised it.",
    options: ["has warned", "was warning", "warns", "had warned"],
    answer: 3,
    explanation:
      "'Long before' plus a past simple clause ('raised') places the warning earlier in the past, which the past perfect makes explicit. 'Has warned' links the action to the present and clashes with the finished past time frame.",
  },
  {
    id: "lk-011",
    section: "language",
    level: "B2+",
    topic: "Present perfect and past perfect",
    format: "sentence-completion",
    prompt: "Since the company ____ to Dublin in 2015, its tax bill has fallen by almost a third.",
    options: ["relocated", "has relocated", "had relocated", "relocates"],
    answer: 0,
    explanation:
      "The since-clause names a finished event with a specific date, so it takes the past simple; the present perfect belongs in the main clause ('has fallen'). 'Has relocated' is tempting because of 'since', but the present perfect cannot combine with a specific past date such as '2015'.",
  },
  {
    id: "lk-012",
    section: "language",
    level: "C1",
    topic: "Present perfect and past perfect",
    format: "sentence-completion",
    prompt:
      "It was only when the audit was complete that we realised how long money ____ from the petty-cash account.",
    options: ["had disappeared", "was disappearing", "had been disappearing", "has been disappearing"],
    answer: 2,
    explanation:
      "'How long' asks about duration up to a past point, so the past perfect continuous is needed. 'Had disappeared' describes a completed event rather than an ongoing process and cannot answer 'how long'; 'has been disappearing' does not fit the past-tense frame set by 'realised'.",
  },

  /* ---------------------------------------------------------------- */
  /* Conditionals                                                      */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-013",
    section: "language",
    level: "A2",
    topic: "Conditionals",
    format: "sentence-completion",
    prompt: "If you ____ the red button, the machine stops immediately.",
    options: ["will press", "pressed", "would press", "press"],
    answer: 3,
    explanation:
      "This is a zero conditional describing a general rule or fact: present simple in both clauses. 'Will press' is wrong because 'will' is not used in the if-clause.",
  },
  {
    id: "lk-014",
    section: "language",
    level: "B1",
    topic: "Conditionals",
    format: "sentence-completion",
    prompt: "If the client ____ the invoice by Friday, we will offer them a 5% discount.",
    options: ["will pay", "paid", "pays", "would pay"],
    answer: 2,
    explanation:
      "A first conditional describes a real future possibility: present simple in the if-clause and 'will' in the main clause. 'Will pay' incorrectly puts 'will' in the if-clause, and 'paid' would create a second conditional that does not match 'we will offer'.",
  },
  {
    id: "lk-015",
    section: "language",
    level: "B1+",
    topic: "Conditionals",
    format: "sentence-completion",
    prompt: "If I ____ you, I would ask HR for a written contract before starting work.",
    options: ["am", "were", "had been", "would be"],
    answer: 1,
    explanation:
      "A second conditional about an imaginary present situation uses the past subjunctive 'were' in the if-clause with 'would' in the main clause. 'Had been' would create a third conditional about the past, which does not fit advice being given now.",
  },
  {
    id: "lk-016",
    section: "language",
    level: "B2",
    topic: "Conditionals",
    format: "sentence-completion",
    prompt: "If the shipment ____ on time, we would not have lost the client.",
    options: ["had arrived", "arrived", "has arrived", "would have arrived"],
    answer: 0,
    explanation:
      "A third conditional describes an unreal past situation: past perfect in the if-clause and 'would have' + past participle in the main clause. 'Arrived' (past simple) would form a second conditional, which does not match 'would not have lost'.",
  },
  {
    id: "lk-017",
    section: "language",
    level: "B2",
    topic: "Conditionals",
    format: "best-rewrite",
    prompt:
      "Choose the sentence closest in meaning to: 'We didn't win the contract because our bid was too high.'",
    options: [
      "If our bid hadn't been so high, we would have won the contract.",
      "If our bid weren't so high, we would win the contract.",
      "If our bid hadn't been so high, we would win the contract.",
      "If our bid had been lower, we might not have won the contract.",
    ],
    answer: 0,
    explanation:
      "The original describes a past cause and a past result, so the third conditional is needed in both clauses. 'Weren't ... would win' refers to a present or general situation, and the mixed version 'hadn't been ... would win' wrongly places the result in the present.",
  },
  {
    id: "lk-018",
    section: "language",
    level: "B2+",
    topic: "Conditionals",
    format: "sentence-completion",
    prompt: "____ the shipment arrive damaged, please photograph the packaging before signing for it.",
    options: ["If", "Should", "Would", "Unless"],
    answer: 1,
    explanation:
      "'Should' can be placed at the front of a conditional clause instead of 'if', giving a formal first conditional: 'Should the shipment arrive' = 'If the shipment should arrive'. 'If' is not possible here because the verb 'arrive' has no third-person -s; it would have to be 'If the shipment arrives'.",
  },
  {
    id: "lk-019",
    section: "language",
    level: "C1",
    topic: "Conditionals",
    format: "sentence-completion",
    prompt: "Had the board not intervened, the merger ____ through months ago.",
    options: ["would go", "had gone", "would have gone", "will have gone"],
    answer: 2,
    explanation:
      "'Had the board not intervened' is an inverted third conditional (= 'If the board had not intervened'), so the main clause needs 'would have' + past participle. 'Would go' describes a present or future result and does not fit 'months ago'.",
  },
  {
    id: "lk-020",
    section: "language",
    level: "C1",
    topic: "Conditionals",
    format: "sentence-completion",
    prompt:
      "If the regulator ____ to block the deal, both companies would have to refund their shareholders.",
    options: ["has been", "will be", "would be", "were"],
    answer: 3,
    explanation:
      "'Were to' + infinitive in the if-clause makes a hypothetical future condition sound more formal and less likely. 'Would be' cannot be used in the if-clause of a conditional, and 'will be' does not match 'would have to' in the main clause.",
  },

  /* ---------------------------------------------------------------- */
  /* Mixed conditionals                                                */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-021",
    section: "language",
    level: "B2+",
    topic: "Mixed conditionals",
    format: "sentence-completion",
    prompt: "If I ____ the training course last year, I would be able to use the new software now.",
    options: ["attended", "have attended", "had attended", "would attend"],
    answer: 2,
    explanation:
      "This mixed conditional combines a past condition (past perfect) with a present result ('would be able to ... now'). 'Attended' would be a second conditional about an unreal present, which does not fit 'last year'.",
  },
  {
    id: "lk-022",
    section: "language",
    level: "B2+",
    topic: "Mixed conditionals",
    format: "sentence-completion",
    prompt:
      "If Olga ____ so risk-averse, she would have invested in the start-up when she had the chance.",
    options: ["weren't", "wouldn't be", "isn't", "won't be"],
    answer: 0,
    explanation:
      "Olga's cautious character is a present, permanent trait, so the if-clause uses the past subjunctive 'weren't', while the result lies in the past ('would have invested'). 'Isn't' would make a real present condition, which cannot combine with an unreal past result.",
  },
  {
    id: "lk-023",
    section: "language",
    level: "C1",
    topic: "Mixed conditionals",
    format: "best-rewrite",
    prompt:
      "Choose the sentence closest in meaning to: 'I didn't study finance at university, so I don't understand these projections.'",
    options: [
      "If I studied finance at university, I would understand these projections.",
      "If I had studied finance at university, I would have understood these projections.",
      "If I had studied finance, I wouldn't understand these projections.",
      "If I had studied finance at university, I would understand these projections.",
    ],
    answer: 3,
    explanation:
      "The cause is in the past (no finance degree) and the result is present (not understanding now), so a mixed conditional with past perfect + 'would' + infinitive is needed. The full third conditional 'would have understood' moves the result into the past, which the original does not say.",
  },
  {
    id: "lk-024",
    section: "language",
    level: "C1",
    topic: "Mixed conditionals",
    format: "sentence-completion",
    prompt:
      "We wouldn't be facing a fine today if the compliance team ____ the regulator's letter when it arrived in March.",
    options: ["has answered", "had answered", "answered", "would have answered"],
    answer: 1,
    explanation:
      "The result clause is present ('wouldn't be facing ... today') but the condition is a past event ('in March'), so the if-clause takes the past perfect. 'Answered' (past simple) would signal an unreal present habit rather than a specific missed action in the past.",
  },
  {
    id: "lk-025",
    section: "language",
    level: "C2",
    topic: "Mixed conditionals",
    format: "sentence-completion",
    prompt:
      "Had the finance director not left so abruptly in June, the department ____ in the chaos it is in now.",
    options: ["had not been", "would not be", "would not have been", "will not be"],
    answer: 1,
    explanation:
      "The inverted past perfect clause describes an unreal past condition, and 'it is in now' anchors the result in the present, so 'would not be' is required. 'Would not have been' would move the result into the past and clash with 'now'.",
  },

  /* ---------------------------------------------------------------- */
  /* Passive voice                                                     */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-026",
    section: "language",
    level: "B1+",
    topic: "Passive voice",
    format: "sentence-completion",
    prompt: "All expense claims ____ by a line manager before they are paid.",
    options: ["must approve", "must be approve", "must have approved", "must be approved"],
    answer: 3,
    explanation:
      "A passive with a modal verb is formed with modal + be + past participle. 'Must approve' is active and would mean the claims do the approving; 'must have approved' is an active form referring to the past.",
  },
  {
    id: "lk-027",
    section: "language",
    level: "B2",
    topic: "Passive voice",
    format: "sentence-completion",
    prompt: "We ____ the office repainted last month, and the smell still hasn't gone.",
    options: ["had", "have", "were", "did"],
    answer: 0,
    explanation:
      "The causative structure 'have something done' means arranging for someone else to do a job, and 'last month' requires the past simple 'had'. 'Have' is the right verb but the wrong tense for a finished past action.",
  },
  {
    id: "lk-028",
    section: "language",
    level: "B2+",
    topic: "Passive voice",
    format: "best-rewrite",
    prompt:
      "Choose the sentence closest in meaning to: 'People say that the company is planning to cut 500 jobs.'",
    options: [
      "The company is said to plan cutting 500 jobs.",
      "The company said to be planning to cut 500 jobs.",
      "The company is said to be planning to cut 500 jobs.",
      "It is said the company to be planning to cut 500 jobs.",
    ],
    answer: 2,
    explanation:
      "The passive reporting structure is subject + is said + to-infinitive, and a continuous meaning keeps 'to be planning'. 'The company said to be planning' lacks the auxiliary 'is' and reads as an active verb, while 'said to plan cutting' changes the pattern of 'plan', which takes a to-infinitive.",
  },
  {
    id: "lk-029",
    section: "language",
    level: "B2+",
    topic: "Passive voice",
    format: "best-rewrite",
    prompt:
      "Choose the best passive rewrite of: 'Someone should have told the customers about the recall weeks ago.'",
    options: [
      "The customers should be told about the recall weeks ago.",
      "The customers should have told about the recall weeks ago.",
      "The customers had to be told about the recall weeks ago.",
      "The customers should have been told about the recall weeks ago.",
    ],
    answer: 3,
    explanation:
      "A past modal passive keeps the modal and the perfect infinitive and adds 'been': should have been + past participle. 'Should have told' is still active and would mean the customers did the telling, and 'had to be told' changes the meaning from criticism to past obligation.",
  },
  {
    id: "lk-030",
    section: "language",
    level: "C1",
    topic: "Passive voice",
    format: "sentence-completion",
    prompt:
      "The quarterly report ____ to the regulator by the time the inquiry was announced, so nothing could be altered.",
    options: [
      "has already been submitted",
      "was already being submitted",
      "had already been submitted",
      "had already submitted",
    ],
    answer: 2,
    explanation:
      "'By the time' plus a past event requires the past perfect, and the report receives the action, so the passive 'had been submitted' is needed. 'Had already submitted' is active and would make the report the one doing the submitting.",
  },
  {
    id: "lk-031",
    section: "language",
    level: "C2",
    topic: "Passive voice",
    format: "sentence-completion",
    prompt:
      "The witness ____ the documents before they were shredded, which is why her testimony is so damaging.",
    options: [
      "is believed to have been seen",
      "is believed to have seen",
      "was believed to see",
      "is believed having seen",
    ],
    answer: 1,
    explanation:
      "In passive reporting structures, an action earlier than the reporting verb is expressed with the perfect infinitive: is believed + to have seen. 'Is believed to have been seen' makes the witness the object of the seeing, which reverses the meaning, and 'believed having seen' is not a possible pattern.",
  },

  /* ---------------------------------------------------------------- */
  /* Reported speech                                                   */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-032",
    section: "language",
    level: "B1",
    topic: "Reported speech",
    format: "sentence-completion",
    prompt: "Yesterday the receptionist told me that the manager ____ in a meeting.",
    options: ["was", "is", "has been", "will be"],
    answer: 0,
    explanation:
      "When the reporting verb is in the past ('told') and the situation is no longer current, the present simple of the original words ('is in a meeting') shifts back to the past simple. 'Is' keeps the original tense, which is only possible when the situation is still true at the moment of reporting.",
  },
  {
    id: "lk-033",
    section: "language",
    level: "B1+",
    topic: "Reported speech",
    format: "sentence-completion",
    prompt: "The supplier told us that they ____ the order the following day.",
    options: ["would ship", "will ship", "shipped", "are shipping"],
    answer: 0,
    explanation:
      "In reported speech after a past reporting verb, 'will' becomes 'would', and 'tomorrow' becomes 'the following day'. 'Will ship' fails to shift back, and 'shipped' would change the meaning from a promise to a completed action.",
  },
  {
    id: "lk-034",
    section: "language",
    level: "B2",
    topic: "Reported speech",
    format: "best-rewrite",
    prompt:
      "Choose the correct reported version of: 'Have you finished the audit?' the director asked me.",
    options: [
      "The director asked me if I have finished the audit.",
      "The director asked me whether I had finished the audit.",
      "The director asked me had I finished the audit.",
      "The director asked me whether did I finish the audit.",
    ],
    answer: 1,
    explanation:
      "A reported yes/no question uses 'if' or 'whether', normal statement word order, and a tense shift from present perfect to past perfect. 'Asked me if I have finished' fails to shift the tense, and the other two options keep question word order or an auxiliary 'did', which do not belong in reported questions.",
  },
  {
    id: "lk-035",
    section: "language",
    level: "B2+",
    topic: "Reported speech",
    format: "best-rewrite",
    prompt:
      "Choose the correct reported version of: 'Don't sign anything until legal has reviewed it,' she warned the team.",
    options: [
      "She warned the team not signing anything until legal had reviewed it.",
      "She warned the team that they didn't sign anything until legal had reviewed it.",
      "She warned the team not to sign anything until legal had reviewed it.",
      "She warned the team not to sign anything until legal would review it.",
    ],
    answer: 2,
    explanation:
      "A negative instruction is reported with warn + object + not + to-infinitive, and the present perfect in the time clause shifts to the past perfect. 'Until legal would review it' is wrong because 'would' is not used in time clauses, even in reported speech.",
  },
  {
    id: "lk-036",
    section: "language",
    level: "C1",
    topic: "Reported speech",
    format: "sentence-completion",
    prompt: "The chairman ____ that the company had never knowingly broken the law.",
    options: ["persuaded", "assured", "convinced", "maintained"],
    answer: 3,
    explanation:
      "'Maintain' can be followed directly by a that-clause and means to state firmly, often in the face of doubt. 'Persuade', 'assure' and 'convince' all need a personal object before the that-clause ('assured shareholders that...'), so they cannot fill the gap.",
  },
  {
    id: "lk-037",
    section: "language",
    level: "C2",
    topic: "Reported speech",
    format: "best-rewrite",
    prompt:
      "Choose the correct reported version of: 'Must the samples be stored below zero?' the inspector asked.",
    options: [
      "The inspector asked whether must the samples be stored below zero.",
      "The inspector asked whether the samples must have been stored below zero.",
      "The inspector asked whether the samples had to be stored below zero.",
      "The inspector asked if the samples should have been stored below zero.",
    ],
    answer: 2,
    explanation:
      "When 'must' expresses obligation, it is normally reported as 'had to' after a past reporting verb, with statement word order. 'Must have been stored' changes the meaning to a deduction about the past, and 'should have been stored' adds a criticism that the original question does not contain.",
  },

  /* ---------------------------------------------------------------- */
  /* Modal verbs                                                       */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-038",
    section: "language",
    level: "B1",
    topic: "Modal verbs",
    format: "sentence-completion",
    prompt: "Visitors ____ wear a badge at all times; security will turn away anyone without one.",
    options: ["must", "can", "might", "needn't"],
    answer: 0,
    explanation:
      "'Must' expresses a strong obligation or rule, which the second half of the sentence confirms. 'Can' expresses permission or possibility, and 'needn't' means the opposite: that there is no obligation.",
  },
  {
    id: "lk-039",
    section: "language",
    level: "B1+",
    topic: "Modal verbs",
    format: "sentence-completion",
    prompt: "You ____ print the agenda – everyone will have it on their laptops.",
    options: ["mustn't", "can't", "wouldn't", "don't have to"],
    answer: 3,
    explanation:
      "'Don't have to' means that something is not necessary, which fits the explanation that the agenda will be available electronically. 'Mustn't' is the tempting distractor, but it expresses prohibition, not lack of necessity.",
  },
  {
    id: "lk-040",
    section: "language",
    level: "B2",
    topic: "Modal verbs",
    format: "sentence-completion",
    prompt: "The courier ____ the wrong address – the parcel came back marked 'unknown'.",
    options: ["can't have had", "must have had", "should have had", "must had"],
    answer: 1,
    explanation:
      "'Must have' + past participle expresses a confident deduction about the past based on evidence. 'Can't have had' is the opposite deduction, and 'should have had' expresses criticism about what was expected, not a logical conclusion.",
  },
  {
    id: "lk-041",
    section: "language",
    level: "B2+",
    topic: "Modal verbs",
    format: "sentence-completion",
    prompt: "Sven ____ the email – he was on a flight with no Wi-Fi all afternoon.",
    options: ["shouldn't have read", "can't have read", "needn't have read", "might not read"],
    answer: 1,
    explanation:
      "'Can't have' + past participle expresses a confident negative deduction about the past: the evidence makes it impossible. 'Shouldn't have read' would criticise him for reading it, which is not the meaning here.",
  },
  {
    id: "lk-042",
    section: "language",
    level: "C1",
    topic: "Modal verbs",
    format: "best-rewrite",
    prompt:
      "Choose the sentence closest in meaning to: 'It wasn't necessary for you to book a meeting room, but you did.'",
    options: [
      "You didn't need to book a meeting room.",
      "You mustn't have booked a meeting room.",
      "You couldn't have booked a meeting room.",
      "You needn't have booked a meeting room.",
    ],
    answer: 3,
    explanation:
      "'Needn't have' + past participle means an action was done but was unnecessary. 'Didn't need to' describes a lack of necessity without implying that the action was carried out, so it does not capture 'but you did'.",
  },
  {
    id: "lk-043",
    section: "language",
    level: "C2",
    topic: "Modal verbs",
    format: "sentence-completion",
    prompt:
      "You ____ me the figures were provisional before I quoted them to the press as final!",
    options: ["might have told", "may have told", "must have told", "might tell"],
    answer: 0,
    explanation:
      "'Might have' + past participle is used here as a reproach: the speaker complains that the other person failed to do something they easily could have done. 'May have told' expresses a possibility about the past and does not carry this critical sense.",
  },

  /* ---------------------------------------------------------------- */
  /* Phrasal verbs                                                     */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-044",
    section: "language",
    level: "B1",
    topic: "Phrasal verbs",
    format: "word-choice",
    prompt: "We need to ____ a meeting with the new supplier next week.",
    options: ["set out", "set off", "set up", "set in"],
    answer: 2,
    explanation:
      "'Set up' means to arrange or organise something such as a meeting or a system. 'Set off' means to start a journey, and 'set out' means to begin a journey or to explain something in detail.",
  },
  {
    id: "lk-045",
    section: "language",
    level: "B2",
    topic: "Phrasal verbs",
    format: "word-choice",
    prompt: "The company plans to ____ its oldest product line gradually over the next two years.",
    options: ["phase in", "bring out", "put out", "phase out"],
    answer: 3,
    explanation:
      "'Phase out' means to stop using or producing something in gradual stages. 'Phase in' is its opposite, introducing something gradually, and 'bring out' means to launch a new product.",
  },
  {
    id: "lk-046",
    section: "language",
    level: "B2",
    topic: "Phrasal verbs",
    format: "sentence-completion",
    prompt: "I'll ____ the client's complaint tomorrow and let you know what they say.",
    options: ["follow on", "follow after", "follow up on", "follow through"],
    answer: 2,
    explanation:
      "'Follow up on something' means to take further action or make contact again about a matter raised earlier. 'Follow through' means to complete something that has been started and is not used with a direct object in this way.",
  },
  {
    id: "lk-047",
    section: "language",
    level: "B2",
    topic: "Phrasal verbs",
    format: "word-choice",
    prompt: "Legal will ____ the contract once both sides have agreed the terms.",
    options: ["draw out", "draw up", "draw in", "draw on"],
    answer: 1,
    explanation:
      "'Draw up' means to prepare and write a formal document such as a contract or a plan. 'Draw on' means to use a resource or experience, and 'draw out' means to prolong something or to encourage someone to talk.",
  },
  {
    id: "lk-048",
    section: "language",
    level: "B2+",
    topic: "Phrasal verbs",
    format: "word-choice",
    prompt: "Because of the budget cuts, we will have to ____ our expansion plans.",
    options: ["scale back", "scale up", "build up", "step up"],
    answer: 0,
    explanation:
      "'Scale back' means to reduce the size or extent of something, which fits the context of budget cuts. 'Scale up', 'build up' and 'step up' all describe increasing something, which is the opposite meaning.",
  },
  {
    id: "lk-049",
    section: "language",
    level: "B2+",
    topic: "Phrasal verbs",
    format: "sentence-completion",
    prompt: "We're going to ____ twenty temporary workers to cope with the Christmas rush.",
    options: ["take on", "take over", "take up", "take in"],
    answer: 0,
    explanation:
      "'Take on' means to employ someone. 'Take over' means to gain control of a company or a task, and 'take up' means to start a hobby or to occupy space or time.",
  },
  {
    id: "lk-050",
    section: "language",
    level: "C1",
    topic: "Phrasal verbs",
    format: "sentence-completion",
    prompt:
      "The supplier ____ its promise to freeze prices for twelve months, so we are now looking elsewhere.",
    options: ["went along with", "went back on", "went through with", "went back over"],
    answer: 1,
    explanation:
      "'Go back on' a promise or agreement means to break it, which explains why the company is looking for another supplier. 'Went through with' means to carry out a plan despite difficulties, which is the opposite of what happened here.",
  },
  {
    id: "lk-051",
    section: "language",
    level: "C1",
    topic: "Phrasal verbs",
    format: "word-choice",
    prompt: "The merger talks ____ at the last minute when the regulator raised objections.",
    options: ["fell out", "fell off", "fell through", "fell behind"],
    answer: 2,
    explanation:
      "'Fall through' means that a plan or deal fails to happen. 'Fall out' means to quarrel, and 'fall behind' means to fail to keep up with a schedule or with competitors.",
  },

  /* ---------------------------------------------------------------- */
  /* Prepositions                                                      */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-052",
    section: "language",
    level: "A1",
    topic: "Prepositions",
    format: "sentence-completion",
    prompt: "The team meeting is ____ Monday morning.",
    options: ["in", "at", "by", "on"],
    answer: 3,
    explanation:
      "We use 'on' with days of the week and with parts of a named day ('on Monday morning'). 'In' is used with parts of the day on their own ('in the morning') and 'at' with clock times.",
  },
  {
    id: "lk-053",
    section: "language",
    level: "A2",
    topic: "Prepositions",
    format: "sentence-completion",
    prompt: "I usually go to work ____ bus, but today I'm driving.",
    options: ["in", "with", "by", "on"],
    answer: 2,
    explanation:
      "'By' + means of transport (by bus, by train, by car) describes how someone travels. 'On' is only possible with an article ('on the bus'), and 'in' is used for cars and taxis ('in a taxi').",
  },
  {
    id: "lk-054",
    section: "language",
    level: "B1+",
    topic: "Prepositions",
    format: "word-choice",
    prompt: "Who is ____ charge of the IT budget this year?",
    options: ["in", "on", "at", "under"],
    answer: 0,
    explanation:
      "'In charge of' is a fixed expression meaning responsible for managing something. 'On', 'at' and 'under' do not combine with 'charge' in this meaning.",
  },
  {
    id: "lk-055",
    section: "language",
    level: "B2",
    topic: "Prepositions",
    format: "sentence-completion",
    prompt: "All suppliers must comply ____ our code of conduct before a contract is signed.",
    options: ["to", "by", "for", "with"],
    answer: 3,
    explanation:
      "'Comply' always takes the dependent preposition 'with'. Learners often choose 'to' by analogy with 'conform to' or 'adhere to', but 'comply to' is not standard English.",
  },
  {
    id: "lk-056",
    section: "language",
    level: "B2+",
    topic: "Prepositions",
    format: "word-choice",
    prompt: "The delay was attributed ____ a shortage of raw materials.",
    options: ["by", "to", "for", "with"],
    answer: 1,
    explanation:
      "'Attribute something to something' means to say that it was caused by it, and the dependent preposition is always 'to'. 'By' is tempting because the sentence is passive, but 'by' would introduce the agent who did the attributing, not the cause.",
  },
  {
    id: "lk-057",
    section: "language",
    level: "C1",
    topic: "Prepositions",
    format: "sentence-completion",
    prompt:
      "The new return-to-office policy is ____ odds with everything the company has said about flexible working.",
    options: ["in", "at", "on", "with"],
    answer: 1,
    explanation:
      "'At odds with' is a fixed expression meaning in conflict or disagreement with. The other prepositions do not form an idiom with 'odds' in this sense.",
  },

  /* ---------------------------------------------------------------- */
  /* Articles and determiners                                          */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-058",
    section: "language",
    level: "A2",
    topic: "Articles and determiners",
    format: "sentence-completion",
    prompt: "Could I have ____ glass of water, please?",
    options: ["an", "any", "the", "a"],
    answer: 3,
    explanation:
      "'Glass' is a singular countable noun beginning with a consonant sound, so it takes 'a' when it is not specific. 'An' is used only before vowel sounds, and 'any' cannot be used before a singular countable noun in a request like this.",
  },
  {
    id: "lk-059",
    section: "language",
    level: "B2",
    topic: "Articles and determiners",
    format: "sentence-completion",
    prompt: "____ information you sent yesterday was very useful.",
    options: ["The", "A", "An", "Every"],
    answer: 0,
    explanation:
      "'Information' is an uncountable noun, so it cannot take 'a', 'an' or 'every'; because it is identified by the clause 'you sent yesterday', it takes the definite article. 'An' is tempting because of the vowel sound, but uncountable nouns never take an indefinite article.",
  },
  {
    id: "lk-060",
    section: "language",
    level: "B2",
    topic: "Articles and determiners",
    format: "word-choice",
    prompt: "There isn't ____ time left to redo the whole presentation.",
    options: ["many", "a few", "much", "few"],
    answer: 2,
    explanation:
      "'Time' is uncountable here, so the quantifier must be 'much', which is typically used in negatives and questions. 'Many', 'few' and 'a few' are only used with plural countable nouns.",
  },
  {
    id: "lk-061",
    section: "language",
    level: "B2+",
    topic: "Articles and determiners",
    format: "sentence-completion",
    prompt: "____ of the two proposals was acceptable, so we asked the agency for a third.",
    options: ["None", "Both", "Either", "Neither"],
    answer: 3,
    explanation:
      "'Neither' refers to two items and means 'not one and not the other', which explains why a third proposal was requested. 'None' is used for three or more, and 'both' would require the plural verb 'were' and contradicts the meaning.",
  },
  {
    id: "lk-062",
    section: "language",
    level: "C2",
    topic: "Articles and determiners",
    format: "sentence-completion",
    prompt:
      "Two directors resigned last week, and ____ three are expected to follow before the AGM.",
    options: ["each", "others", "another", "other"],
    answer: 2,
    explanation:
      "'Another' can be followed by a number plus a plural noun to mean an additional quantity ('another three directors'). 'Other three' needs a determiner ('the other three'), and 'others' is a pronoun that cannot be followed by a number.",
  },

  /* ---------------------------------------------------------------- */
  /* Gerunds and infinitives                                           */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-063",
    section: "language",
    level: "B1",
    topic: "Gerunds and infinitives",
    format: "sentence-completion",
    prompt: "I enjoy ____ with clients from different countries.",
    options: ["work", "working", "to work", "worked"],
    answer: 1,
    explanation:
      "'Enjoy' is always followed by a gerund (-ing form). 'To work' is a common error because many verbs take the infinitive, but 'enjoy' is not one of them.",
  },
  {
    id: "lk-064",
    section: "language",
    level: "B1+",
    topic: "Gerunds and infinitives",
    format: "sentence-completion",
    prompt: "The supplier agreed ____ the delivery charge if we ordered 500 units.",
    options: ["to waive", "waiving", "waive", "to waiving"],
    answer: 0,
    explanation:
      "'Agree' is followed by a to-infinitive. 'Waiving' is wrong because 'agree' does not take a gerund, and 'to waiving' mixes the two patterns.",
  },
  {
    id: "lk-065",
    section: "language",
    level: "B2",
    topic: "Gerunds and infinitives",
    format: "sentence-completion",
    prompt:
      "Did you remember ____ the office before you left last night? The cleaner found the door open.",
    options: ["to lock", "locking", "lock", "to have locked"],
    answer: 0,
    explanation:
      "'Remember to do' refers to not forgetting a task that needs to be carried out, which is the question here. 'Remember doing' means having a memory of an action that was definitely performed, which does not fit the context of a door found open.",
  },
  {
    id: "lk-066",
    section: "language",
    level: "B2+",
    topic: "Gerunds and infinitives",
    format: "sentence-completion",
    prompt: "The consultant recommended ____ the two warehouses into a single distribution centre.",
    options: ["merge", "merging", "to merge", "having merged"],
    answer: 1,
    explanation:
      "'Recommend' is followed by a gerund (or by a that-clause), not by a to-infinitive. 'To merge' is a frequent error made by analogy with verbs such as 'decide' or 'want', which do take the infinitive.",
  },
  {
    id: "lk-067",
    section: "language",
    level: "C1",
    topic: "Gerunds and infinitives",
    format: "sentence-completion",
    prompt: "The site manager denied ____ of the safety breach before the inspection took place.",
    options: ["to be informed", "to have been informed", "having been informed", "being informing"],
    answer: 2,
    explanation:
      "'Deny' takes a gerund, and because the informing would have happened earlier than the denial, the perfect passive gerund 'having been informed' is needed. 'To have been informed' has the right time reference but the wrong pattern, since 'deny' never takes an infinitive.",
  },
  {
    id: "lk-068",
    section: "language",
    level: "C2",
    topic: "Gerunds and infinitives",
    format: "best-rewrite",
    prompt:
      "Choose the sentence closest in meaning to: 'It seems that the auditors overlooked the discrepancy.'",
    options: [
      "The auditors seem to overlook the discrepancy.",
      "The auditors seemed to have been overlooking the discrepancy.",
      "The auditors are seeming to have overlooked the discrepancy.",
      "The auditors seem to have overlooked the discrepancy.",
    ],
    answer: 3,
    explanation:
      "A present 'seems' combined with a past event is expressed with seem + perfect infinitive ('seem to have overlooked'). 'Seem to overlook' describes a present or habitual action, and 'seemed to have been overlooking' shifts both the impression and the action into the past.",
  },

  /* ---------------------------------------------------------------- */
  /* Relative clauses                                                  */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-069",
    section: "language",
    level: "B1",
    topic: "Relative clauses",
    format: "sentence-completion",
    prompt: "The woman ____ runs the Madrid office is visiting us next week.",
    options: ["which", "whose", "who", "whom"],
    answer: 2,
    explanation:
      "'Who' is the subject relative pronoun for people. 'Which' is used for things, 'whose' shows possession, and 'whom' is only used for the object of the relative clause.",
  },
  {
    id: "lk-070",
    section: "language",
    level: "B1+",
    topic: "Relative clauses",
    format: "sentence-completion",
    prompt: "This is the warehouse ____ we store the seasonal stock.",
    options: ["where", "which", "that", "who"],
    answer: 0,
    explanation:
      "'Where' replaces 'in which' to refer to a place where something happens. 'Which' or 'that' would only be possible with a preposition ('in which we store the stock' or 'that we store the stock in').",
  },
  {
    id: "lk-071",
    section: "language",
    level: "B2",
    topic: "Relative clauses",
    format: "sentence-completion",
    prompt: "The consultant ____ report we discussed yesterday has sent a revised version.",
    options: ["who's", "which", "that", "whose"],
    answer: 3,
    explanation:
      "'Whose' is the possessive relative pronoun: the report belongs to the consultant. 'Who's' is the tempting distractor because it sounds identical, but it is a contraction of 'who is' or 'who has'.",
  },
  {
    id: "lk-072",
    section: "language",
    level: "B2+",
    topic: "Relative clauses",
    format: "sentence-completion",
    prompt: "The project manager, ____ we had expected to resign, has instead been promoted.",
    options: ["which", "whom", "that", "whose"],
    answer: 1,
    explanation:
      "The pronoun is the object of 'had expected' and refers to a person in a non-defining clause, so the formal object pronoun 'whom' is correct. 'That' cannot introduce a non-defining relative clause (one separated by commas).",
  },
  {
    id: "lk-073",
    section: "language",
    level: "C1",
    topic: "Relative clauses",
    format: "best-rewrite",
    prompt:
      "Choose the sentence that correctly combines: 'The supplier missed three deadlines. This forced us to look for an alternative.'",
    options: [
      "The supplier missed three deadlines, that forced us to look for an alternative.",
      "The supplier missed three deadlines, which forced us to look for an alternative.",
      "The supplier missed three deadlines, what forced us to look for an alternative.",
      "The supplier missed three deadlines, which it forced us to look for an alternative.",
    ],
    answer: 1,
    explanation:
      "A sentential relative clause with 'which' can refer back to the whole of the previous clause (the fact that deadlines were missed). 'That' and 'what' cannot be used in this way after a comma, and adding 'it' creates a redundant subject.",
  },
  {
    id: "lk-074",
    section: "language",
    level: "C2",
    topic: "Relative clauses",
    format: "sentence-completion",
    prompt:
      "The report, ____ findings the board has yet to act, was commissioned more than two years ago.",
    options: ["of whose", "whose", "on which", "on whose"],
    answer: 3,
    explanation:
      "The verb is 'act on', so the preposition must be carried into the relative clause along with the possessive 'whose': 'on whose findings the board has yet to act'. 'Whose findings' alone leaves 'act' without its preposition, and 'on which' does not express possession.",
  },

  /* ---------------------------------------------------------------- */
  /* Subject-verb agreement                                            */
  /* ---------------------------------------------------------------- */
  {
    id: "lk-075",
    section: "language",
    level: "B2",
    topic: "Subject-verb agreement",
    format: "sentence-completion",
    prompt: "Each of the regional managers ____ a quarterly sales target to meet.",
    options: ["has", "have", "are having", "were having"],
    answer: 0,
    explanation:
      "'Each' is grammatically singular, even when followed by 'of' + plural noun, so it takes a singular verb. 'Have' is the tempting distractor because 'managers' is plural, but it is not the grammatical subject.",
  },
  {
    id: "lk-076",
    section: "language",
    level: "B2+",
    topic: "Subject-verb agreement",
    format: "sentence-completion",
    prompt: "Neither the CFO nor the auditors ____ aware of the second bank account.",
    options: ["was", "has been", "were", "is"],
    answer: 2,
    explanation:
      "With 'neither ... nor', the verb agrees with the subject nearest to it, which here is the plural 'auditors'. 'Was' would be correct only if the nearer subject were singular, as in 'Neither the auditors nor the CFO was aware'.",
  },
  {
    id: "lk-077",
    section: "language",
    level: "B2+",
    topic: "Subject-verb agreement",
    format: "sentence-completion",
    prompt: "The number of complaints ____ fallen sharply since we changed courier.",
    options: ["have", "are", "were", "has"],
    answer: 3,
    explanation:
      "'The number of' + plural noun refers to a single figure and takes a singular verb. 'Have' is tempting because of the plural 'complaints', but the head of the subject is 'number'.",
  },
  {
    id: "lk-078",
    section: "language",
    level: "C1",
    topic: "Subject-verb agreement",
    format: "sentence-completion",
    prompt: "A number of invoices ____ still unpaid at the end of the quarter.",
    options: ["is", "has been", "were", "was"],
    answer: 2,
    explanation:
      "'A number of' means 'several' and functions as a plural quantifier, so the verb agrees with the plural noun 'invoices'. Contrast this with 'the number of', which is singular.",
  },
  {
    id: "lk-079",
    section: "language",
    level: "C1",
    topic: "Subject-verb agreement",
    format: "sentence-completion",
    prompt: "Twenty thousand euros ____ a lot to pay for a new logo.",
    options: ["are", "is", "were", "have been"],
    answer: 1,
    explanation:
      "A sum of money, a distance or a period of time is treated as a single unit and takes a singular verb. 'Are' is tempting because 'euros' is plural, but the amount is being considered as one quantity.",
  },
  {
    id: "lk-080",
    section: "language",
    level: "C2",
    topic: "Subject-verb agreement",
    format: "sentence-completion",
    prompt: "Not only the suppliers but also the bank ____ to be informed of any change of ownership.",
    options: ["has", "have", "are", "were"],
    answer: 0,
    explanation:
      "With 'not only ... but also', the verb agrees with the second subject, 'the bank', which is singular. 'Have' is tempting because 'suppliers' is plural, but the subject nearest the verb determines agreement.",
  },
];
