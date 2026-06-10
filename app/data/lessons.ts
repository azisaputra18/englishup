export type Lesson = {
  slug: string;
  title: string;
  icon: string;
  category: string;

  description: string;

  explanation: string;
  formula?: string;

  tips?: string[];

  commonMistakes?: {
    wrong: string;
    correct: string;
  }[];

  examples: {
    sentence: string;
    translation: string;
  }[];
};

export const lessons: Lesson[] = [
  {
  slug: "articles",
  title: "Articles",
  icon: "📘",
  category: "Grammar",

  description:
    "Learn how to use a, an, and the correctly in English sentences.",

  explanation: `Articles are small words that come before nouns. There are three articles in English: a, an, and the.

'A' is used before singular nouns that begin with a consonant sound.

'An' is used before singular nouns that begin with a vowel sound.

'The' is used when talking about something specific that both the speaker and listener know.

Articles are one of the most common grammar topics in English and are used in almost every conversation and piece of writing.`,

  formula: `a + singular noun
an + vowel sound noun
the + specific noun`,

  tips: [
    "Use 'a' before consonant sounds.",
    "Use 'an' before vowel sounds.",
    "Use 'the' when talking about something specific.",
    "Do not use 'the' for general plural nouns.",
    "Listen to the sound, not just the spelling."
  ],

  commonMistakes: [
    {
      wrong: "I saw an dog.",
      correct: "I saw a dog."
    },
    {
      wrong: "She is a honest person.",
      correct: "She is an honest person."
    },
    {
      wrong: "The cats are friendly. (talking about cats in general)",
      correct: "Cats are friendly."
    }
  ],

  examples: [
    {
      sentence: "I bought a book yesterday.",
      translation: "Saya membeli sebuah buku kemarin."
    },
    {
      sentence: "She ate an apple.",
      translation: "Dia makan sebuah apel."
    },
    {
      sentence: "The sun is shining.",
      translation: "Matahari sedang bersinar."
    },
    {
      sentence: "A teacher helped me.",
      translation: "Seorang guru membantu saya."
    },
    {
      sentence: "An elephant is a large animal.",
      translation: "Gajah adalah hewan besar."
    },
    {
      sentence: "The movie was amazing.",
      translation: "Film itu sangat luar biasa."
    },
    {
      sentence: "I need a pen.",
      translation: "Saya membutuhkan sebuah pena."
    },
    {
      sentence: "She found an old photo.",
      translation: "Dia menemukan foto lama."
    }
  ]
},
{
  slug: "pronouns",
  title: "Pronouns",
  icon: "👤",
  category: "Grammar",

  description:
    "Learn how pronouns replace nouns in sentences.",

  explanation: `Pronouns are words used instead of nouns. They help avoid repeating the same noun over and over again.

Common pronouns include:
I, You, He, She, It, We, and They.

Pronouns make sentences shorter, clearer, and easier to understand.`,

  formula: `Pronoun + Verb + Object`,

  tips: [
    "Use 'he' for males.",
    "Use 'she' for females.",
    "Use 'it' for animals or things.",
    "Use 'they' for groups of people.",
    "Match pronouns with the correct verb."
  ],

  commonMistakes: [
    {
      wrong: "She are my friend.",
      correct: "She is my friend."
    },
    {
      wrong: "It are a cat.",
      correct: "It is a cat."
    }
  ],

  examples: [
    {
      sentence: "He is a doctor.",
      translation: "Dia adalah seorang dokter."
    },
    {
      sentence: "She likes reading books.",
      translation: "Dia suka membaca buku."
    },
    {
      sentence: "They are playing football.",
      translation: "Mereka sedang bermain sepak bola."
    },
    {
      sentence: "We study English every day.",
      translation: "Kami belajar bahasa Inggris setiap hari."
    },
    {
      sentence: "It is very expensive.",
      translation: "Itu sangat mahal."
    },
    {
      sentence: "I love my family.",
      translation: "Saya mencintai keluarga saya."
    }
  ]
},
  {
  slug: "prepositions",
  title: "Prepositions",
  icon: "📍",
  category: "Grammar",

  description:
    "Learn how to use words that show place, time, and direction.",

  explanation: `Prepositions are words that connect nouns or pronouns to other words in a sentence.

They often show:
• Place (in, on, under, behind)
• Time (at, on, in)
• Direction (to, into, toward)

Prepositions help explain where, when, and how something happens.`,

  formula: `Subject + Verb + Preposition + Noun`,

  tips: [
    "Use 'in' for months, years, and large places.",
    "Use 'on' for days and surfaces.",
    "Use 'at' for exact times and specific locations.",
    "Learn common preposition combinations.",
    "Practice with real-life examples."
  ],

  commonMistakes: [
    {
      wrong: "I was born on 2010.",
      correct: "I was born in 2010."
    },
    {
      wrong: "The book is in the table.",
      correct: "The book is on the table."
    },
    {
      wrong: "She arrived in 8 PM.",
      correct: "She arrived at 8 PM."
    }
  ],

  examples: [
    {
      sentence: "The keys are on the table.",
      translation: "Kuncinya berada di atas meja."
    },
    {
      sentence: "I live in Jakarta.",
      translation: "Saya tinggal di Jakarta."
    },
    {
      sentence: "The class starts at 8 o'clock.",
      translation: "Kelas dimulai pukul 8."
    },
    {
      sentence: "The cat is under the chair.",
      translation: "Kucing itu berada di bawah kursi."
    },
    {
      sentence: "She walked into the room.",
      translation: "Dia berjalan masuk ke ruangan."
    },
    {
      sentence: "We will meet on Monday.",
      translation: "Kami akan bertemu pada hari Senin."
    },
    {
      sentence: "The picture is behind the door.",
      translation: "Gambar itu berada di belakang pintu."
    },
    {
      sentence: "He arrived at the airport.",
      translation: "Dia tiba di bandara."
    }
  ]
},
{
  slug: "adjectives",
  title: "Adjectives",
  icon: "🎨",
  category: "Grammar",

  description:
    "Learn how adjectives describe nouns and make sentences more detailed.",

  explanation: `Adjectives are words that describe nouns.

They tell us:
• What kind?
• Which one?
• How many?

Adjectives make writing and speaking more interesting by adding details about people, places, and things.`,

  formula: `Adjective + Noun`,

  tips: [
    "Place adjectives before nouns.",
    "Use multiple adjectives carefully.",
    "Avoid repeating the same adjective too often.",
    "Use descriptive adjectives to make writing stronger.",
    "Learn common adjective pairs."
  ],

  commonMistakes: [
    {
      wrong: "The car red is fast.",
      correct: "The red car is fast."
    },
    {
      wrong: "She is beauty.",
      correct: "She is beautiful."
    },
    {
      wrong: "He has a intelligence dog.",
      correct: "He has an intelligent dog."
    }
  ],

  examples: [
    {
      sentence: "She has a beautiful smile.",
      translation: "Dia memiliki senyum yang indah."
    },
    {
      sentence: "The blue car is expensive.",
      translation: "Mobil biru itu mahal."
    },
    {
      sentence: "This is a large building.",
      translation: "Ini adalah bangunan yang besar."
    },
    {
      sentence: "He bought a new phone.",
      translation: "Dia membeli ponsel baru."
    },
    {
      sentence: "The weather is cold today.",
      translation: "Cuaca hari ini dingin."
    },
    {
      sentence: "They live in a small house.",
      translation: "Mereka tinggal di rumah kecil."
    },
    {
      sentence: "She wore a beautiful dress.",
      translation: "Dia memakai gaun yang indah."
    },
    {
      sentence: "The test was difficult.",
      translation: "Tes itu sulit."
    }
  ]
},
{
  slug: "subject-verb-agreement",
  title: "Subject Verb Agreement",
  icon: "⚖️",
  category: "Grammar",

  description:
    "Learn how subjects and verbs must agree in number.",

  explanation: `Subject-Verb Agreement means the verb must match the subject.

Singular subjects take singular verbs.

Plural subjects take plural verbs.

This is one of the most common grammar rules tested in English exams.`,

  formula: `Singular Subject + Singular Verb
Plural Subject + Plural Verb`,

  tips: [
    "He, She, It use verbs ending in -s.",
    "I, You, We, They use the base verb.",
    "Identify the real subject before choosing a verb.",
    "Ignore extra phrases between subject and verb.",
    "Watch out for collective nouns."
  ],

  commonMistakes: [
    {
      wrong: "She play football.",
      correct: "She plays football."
    },
    {
      wrong: "They plays football.",
      correct: "They play football."
    },
    {
      wrong: "The students studies hard.",
      correct: "The students study hard."
    }
  ],

  examples: [
    {
      sentence: "He works in a bank.",
      translation: "Dia bekerja di bank."
    },
    {
      sentence: "They work in a bank.",
      translation: "Mereka bekerja di bank."
    },
    {
      sentence: "She studies every night.",
      translation: "Dia belajar setiap malam."
    },
    {
      sentence: "We study every night.",
      translation: "Kami belajar setiap malam."
    },
    {
      sentence: "The dog barks loudly.",
      translation: "Anjing itu menggonggong keras."
    },
    {
      sentence: "The dogs bark loudly.",
      translation: "Anjing-anjing itu menggonggong keras."
    },
    {
      sentence: "My brother drives carefully.",
      translation: "Saudara laki-laki saya mengemudi dengan hati-hati."
    },
    {
      sentence: "My friends drive carefully.",
      translation: "Teman-teman saya mengemudi dengan hati-hati."
    }
  ]
},
{
  slug: "nouns",
  title: "Nouns",
  icon: "🏷️",
  category: "Grammar",

  description:
    "Learn about naming words for people, places, things, and ideas.",

  explanation: `A noun is a word that names a person, place, thing, or idea.

Types of nouns:
• Person: teacher, doctor, student
• Place: school, city, park
• Thing: book, phone, table
• Idea: love, happiness, freedom

Nouns are one of the most important parts of speech because every sentence usually contains at least one noun.`,

  formula: `Noun = Person | Place | Thing | Idea`,

  tips: [
    "Capitalize proper nouns.",
    "Identify the noun before analyzing a sentence.",
    "Every subject is usually a noun or pronoun.",
    "Learn common noun categories.",
    "Practice spotting nouns in reading passages."
  ],

  commonMistakes: [
    {
      wrong: "jakarta is a large city.",
      correct: "Jakarta is a large city."
    },
    {
      wrong: "She is a doctoring.",
      correct: "She is a doctor."
    }
  ],

  examples: [
    { sentence: "The teacher entered the classroom.", translation: "Guru memasuki kelas." },
    { sentence: "Jakarta is a busy city.", translation: "Jakarta adalah kota yang sibuk." },
    { sentence: "I bought a new laptop.", translation: "Saya membeli laptop baru." },
    { sentence: "Honesty is important.", translation: "Kejujuran itu penting." },
    { sentence: "The book is on the table.", translation: "Buku itu ada di atas meja." },
    { sentence: "My brother is a pilot.", translation: "Saudara laki-laki saya adalah seorang pilot." }
  ]
},
{
  slug: "verbs",
  title: "Verbs",
  icon: "🏃",
  category: "Grammar",

  description:
    "Learn how action words are used in English sentences.",

  explanation: `Verbs describe actions, events, or states of being.

Examples of action verbs:
run, walk, eat, study

Examples of state verbs:
be, seem, know, like

A sentence is usually incomplete without a verb.`,

  formula: `Subject + Verb + Object`,

  tips: [
    "Every sentence needs a verb.",
    "Match the verb with the correct tense.",
    "Learn irregular verbs.",
    "Practice common daily verbs.",
    "Watch subject-verb agreement."
  ],

  commonMistakes: [
    {
      wrong: "She go to school.",
      correct: "She goes to school."
    },
    {
      wrong: "I am go to work.",
      correct: "I am going to work."
    }
  ],

  examples: [
    { sentence: "She studies English every day.", translation: "Dia belajar bahasa Inggris setiap hari." },
    { sentence: "They play football after school.", translation: "Mereka bermain sepak bola setelah sekolah." },
    { sentence: "He drives carefully.", translation: "Dia mengemudi dengan hati-hati." },
    { sentence: "We eat dinner together.", translation: "Kami makan malam bersama." },
    { sentence: "I know the answer.", translation: "Saya tahu jawabannya." },
    { sentence: "The baby sleeps peacefully.", translation: "Bayi itu tidur dengan tenang." }
  ]
},
{
  slug: "adverbs",
  title: "Adverbs",
  icon: "⚡",
  category: "Grammar",

  description:
    "Learn how adverbs describe verbs, adjectives, and other adverbs.",

  explanation: `Adverbs give more information about actions.

They answer questions like:
• How?
• When?
• Where?
• How often?

Many adverbs end with -ly, but not all of them do.`,

  formula: `Verb + Adverb`,

  tips: [
    "Many adverbs end in -ly.",
    "Use adverbs to make writing more descriptive.",
    "Don't confuse adjectives with adverbs.",
    "Practice common adverbs first.",
    "Watch adverb placement."
  ],

  commonMistakes: [
    {
      wrong: "She sings beautiful.",
      correct: "She sings beautifully."
    },
    {
      wrong: "He drives careless.",
      correct: "He drives carelessly."
    }
  ],

  examples: [
    { sentence: "She sings beautifully.", translation: "Dia bernyanyi dengan indah." },
    { sentence: "He drives carefully.", translation: "Dia mengemudi dengan hati-hati." },
    { sentence: "They arrived early.", translation: "Mereka tiba lebih awal." },
    { sentence: "I always brush my teeth.", translation: "Saya selalu menyikat gigi." },
    { sentence: "The baby slept peacefully.", translation: "Bayi itu tidur dengan tenang." },
    { sentence: "She quickly finished her work.", translation: "Dia dengan cepat menyelesaikan pekerjaannya." }
  ]
},
{
  slug: "modal-verbs",
  title: "Modal Verbs",
  icon: "🔑",
  category: "Grammar",

  description:
    "Learn how modal verbs express ability, possibility, permission, and obligation.",

  explanation: `Modal verbs are helping verbs that change the meaning of the main verb.

Common modal verbs:
• Can
• Could
• May
• Might
• Must
• Should
• Will
• Would

Modal verbs are always followed by the base form of a verb.`,

  formula: `Subject + Modal Verb + Base Verb`,

  tips: [
    "Use can for ability.",
    "Use should for advice.",
    "Use must for strong obligation.",
    "Never add -s after modal verbs.",
    "Use the base verb after every modal."
  ],

  commonMistakes: [
    {
      wrong: "She can sings well.",
      correct: "She can sing well."
    },
    {
      wrong: "He must studies harder.",
      correct: "He must study harder."
    },
    {
      wrong: "They should goes now.",
      correct: "They should go now."
    }
  ],

  examples: [
    { sentence: "I can swim.", translation: "Saya bisa berenang." },
    { sentence: "You should study harder.", translation: "Kamu harus belajar lebih giat." },
    { sentence: "We must follow the rules.", translation: "Kita harus mengikuti aturan." },
    { sentence: "She may come later.", translation: "Dia mungkin datang nanti." },
    { sentence: "They will help us.", translation: "Mereka akan membantu kita." },
    { sentence: "Could you open the door?", translation: "Bisakah kamu membuka pintu?" },
    { sentence: "You must wear a helmet.", translation: "Kamu harus memakai helm." }
  ]
},
{
  slug: "comparatives-superlatives",
  title: "Comparatives & Superlatives",
  icon: "📊",
  category: "Grammar",

  description:
    "Learn how to compare people, places, and things.",

  explanation: `Comparatives are used to compare two things.

Superlatives are used to compare three or more things.

Short adjectives usually add -er and -est.

Long adjectives use more and most.`,

  formula: `Comparative:
Adjective + er + than

more + adjective + than

Superlative:
the + adjective + est

the most + adjective`,

  tips: [
    "Use 'than' after comparative forms.",
    "Use 'the' before superlative forms.",
    "Short adjectives usually take -er and -est.",
    "Long adjectives use more and most.",
    "Watch irregular forms."
  ],

  commonMistakes: [
    {
      wrong: "She is more taller than me.",
      correct: "She is taller than me."
    },
    {
      wrong: "He is smartest student.",
      correct: "He is the smartest student."
    },
    {
      wrong: "This is the most easiest question.",
      correct: "This is the easiest question."
    }
  ],

  examples: [
    {
      sentence: "My car is faster than yours.",
      translation: "Mobil saya lebih cepat daripada mobilmu."
    },
    {
      sentence: "She is taller than her sister.",
      translation: "Dia lebih tinggi daripada saudara perempuannya."
    },
    {
      sentence: "This is the biggest building in town.",
      translation: "Ini adalah bangunan terbesar di kota."
    },
    {
      sentence: "He is the most intelligent student.",
      translation: "Dia adalah siswa paling cerdas."
    },
    {
      sentence: "English is easier than Japanese.",
      translation: "Bahasa Inggris lebih mudah daripada bahasa Jepang."
    }
  ]
},
{
  slug: "question-forms",
  title: "Question Forms",
  icon: "❓",
  category: "Grammar",

  description:
    "Learn how to create correct English questions.",

  explanation: `English questions often use auxiliary verbs such as do, does, did, is, are, was, were, have, and will.

Questions can be Yes/No questions or WH-Questions.

WH words include:
Who, What, Where, When, Why, and How.`,

  formula: `Do/Does + Subject + Verb?

WH Word + Auxiliary + Subject + Verb?`,

  tips: [
    "Use does for singular third person.",
    "Use do for I, you, we, they.",
    "Use did for past tense questions.",
    "Start WH questions with the correct WH word.",
    "Keep verb in base form after do/does/did."
  ],

  commonMistakes: [
    {
      wrong: "Where you live?",
      correct: "Where do you live?"
    },
    {
      wrong: "Does she likes coffee?",
      correct: "Does she like coffee?"
    },
    {
      wrong: "What did he went?",
      correct: "What did he do?"
    }
  ],

  examples: [
    {
      sentence: "Do you speak English?",
      translation: "Apakah kamu bisa berbahasa Inggris?"
    },
    {
      sentence: "Where do you live?",
      translation: "Di mana kamu tinggal?"
    },
    {
      sentence: "Why are you late?",
      translation: "Mengapa kamu terlambat?"
    },
    {
      sentence: "What does she do?",
      translation: "Apa pekerjaannya?"
    },
    {
      sentence: "When will they arrive?",
      translation: "Kapan mereka akan tiba?"
    }
  ]
},
{
  slug: "reported-speech",
  title: "Reported Speech",
  icon: "🗣️",
  category: "Grammar",

  description:
    "Learn how to report what someone said.",

  explanation: `Reported speech is used to tell someone what another person said without using their exact words.

When changing direct speech to reported speech, verb tenses often move one step into the past.

Pronouns and time expressions may also change.`,

  formula: `Direct Speech:
"I am tired," she said.

Reported Speech:
She said that she was tired.`,

  tips: [
    "Watch tense changes carefully.",
    "Change pronouns when necessary.",
    "Change time expressions if needed.",
    "Use 'that' when appropriate.",
    "Practice converting direct speech."
  ],

  commonMistakes: [
    {
      wrong: "She said she is tired.",
      correct: "She said she was tired."
    },
    {
      wrong: "He said, he likes coffee.",
      correct: "He said that he liked coffee."
    }
  ],

  examples: [
    {
      sentence: "She said that she was happy.",
      translation: "Dia mengatakan bahwa dia bahagia."
    },
    {
      sentence: "He told me that he liked football.",
      translation: "Dia memberitahu saya bahwa dia menyukai sepak bola."
    },
    {
      sentence: "They said that they would come later.",
      translation: "Mereka mengatakan bahwa mereka akan datang nanti."
    },
    {
      sentence: "My teacher said that English was important.",
      translation: "Guru saya mengatakan bahwa bahasa Inggris penting."
    }
  ]
},
{
  slug: "singular-plural-nouns",
  title: "Singular & Plural Nouns",
  icon: "🔢",
  category: "Grammar",

  description:
    "Learn how nouns change from singular to plural.",

  explanation: `Singular nouns refer to one person, place, thing, or idea.

Plural nouns refer to more than one.

Most nouns become plural by adding -s or -es.

Some nouns have irregular plural forms.`,

  formula: `book → books
box → boxes
child → children
man → men
woman → women`,

  tips: [
    "Add -s to most nouns.",
    "Add -es to nouns ending in s, x, z, ch, or sh.",
    "Learn irregular plural nouns.",
    "Watch spelling changes.",
    "Match plural nouns with plural verbs."
  ],

  commonMistakes: [
    {
      wrong: "Two childs.",
      correct: "Two children."
    },
    {
      wrong: "Three womans.",
      correct: "Three women."
    },
    {
      wrong: "Many informations.",
      correct: "Much information."
    }
  ],

  examples: [
    {
      sentence: "I have one book.",
      translation: "Saya punya satu buku."
    },
    {
      sentence: "I have three books.",
      translation: "Saya punya tiga buku."
    },
    {
      sentence: "The children are playing.",
      translation: "Anak-anak sedang bermain."
    },
    {
      sentence: "Two men are waiting outside.",
      translation: "Dua pria sedang menunggu di luar."
    },
    {
      sentence: "The boxes are heavy.",
      translation: "Kotak-kotak itu berat."
    }
  ]
},
{
  slug: "present-continuous",
  title: "Present Continuous",
  icon: "🔄",
  category: "Tenses",

  description:
    "Learn how to describe actions happening right now.",

  explanation: `Present Continuous is used for actions happening at the moment of speaking.

It is formed using am, is, or are followed by a verb ending in -ing.

This tense is commonly used to talk about temporary actions and current activities.`,

  formula: `Subject + am/is/are + Verb-ing`,

  tips: [
    "Use am with I.",
    "Use is with he, she, it.",
    "Use are with you, we, they.",
    "Always use verb-ing.",
    "Look for words like now and currently."
  ],

  commonMistakes: [
    {
      wrong: "She is play football.",
      correct: "She is playing football."
    },
    {
      wrong: "They is studying.",
      correct: "They are studying."
    }
  ],

  examples: [
    {
      sentence: "I am studying English now.",
      translation: "Saya sedang belajar bahasa Inggris sekarang."
    },
    {
      sentence: "She is cooking dinner.",
      translation: "Dia sedang memasak makan malam."
    },
    {
      sentence: "They are watching TV.",
      translation: "Mereka sedang menonton TV."
    },
    {
      sentence: "We are working on a project.",
      translation: "Kami sedang mengerjakan proyek."
    },
    {
      sentence: "The baby is sleeping.",
      translation: "Bayi itu sedang tidur."
    }
  ]
},
{
  slug: "present-perfect",
  title: "Present Perfect",
  icon: "✅",
  category: "Tenses",

  description:
    "Learn how to connect past actions with the present.",

  explanation: `Present Perfect is used for actions that happened in the past but still affect the present.

It uses have or has plus the past participle (Verb 3).

Common words include already, yet, ever, and never.`,

  formula: `Subject + have/has + Verb 3`,

  tips: [
    "Use has with he, she, it.",
    "Use have with I, you, we, they.",
    "Learn irregular Verb 3 forms.",
    "Use for life experiences.",
    "Do not use a specific past time."
  ],

  commonMistakes: [
    {
      wrong: "I have went there.",
      correct: "I have gone there."
    },
    {
      wrong: "She have finished.",
      correct: "She has finished."
    }
  ],

  examples: [
    {
      sentence: "I have finished my homework.",
      translation: "Saya sudah menyelesaikan PR saya."
    },
    {
      sentence: "She has visited Bali.",
      translation: "Dia pernah mengunjungi Bali."
    },
    {
      sentence: "We have never seen that movie.",
      translation: "Kami belum pernah melihat film itu."
    },
    {
      sentence: "They have already eaten.",
      translation: "Mereka sudah makan."
    },
    {
      sentence: "He has lost his keys.",
      translation: "Dia kehilangan kuncinya."
    }
  ]
},
{
  slug: "past-continuous",
  title: "Past Continuous",
  icon: "⏳",
  category: "Tenses",

  description:
    "Learn how to describe ongoing actions in the past.",

  explanation: `Past Continuous describes an action that was happening at a specific time in the past.

It often appears together with Simple Past.

Usually one action was ongoing when another action interrupted it.`,

  formula: `Subject + was/were + Verb-ing`,

  tips: [
    "Use was with I, he, she, it.",
    "Use were with you, we, they.",
    "Use verb-ing form.",
    "Often used with when.",
    "Good for storytelling."
  ],

  commonMistakes: [
    {
      wrong: "She were studying.",
      correct: "She was studying."
    },
    {
      wrong: "They was playing.",
      correct: "They were playing."
    }
  ],

  examples: [
    {
      sentence: "I was reading when he called.",
      translation: "Saya sedang membaca ketika dia menelepon."
    },
    {
      sentence: "They were sleeping at midnight.",
      translation: "Mereka sedang tidur pada tengah malam."
    },
    {
      sentence: "She was cooking when the phone rang.",
      translation: "Dia sedang memasak ketika telepon berbunyi."
    },
    {
      sentence: "We were watching TV.",
      translation: "Kami sedang menonton TV."
    },
    {
      sentence: "The children were playing outside.",
      translation: "Anak-anak sedang bermain di luar."
    }
  ]
},
{
  slug: "future-continuous",
  title: "Future Continuous",
  icon: "🚀",
  category: "Tenses",

  description:
    "Learn how to describe actions that will be in progress in the future.",

  explanation: `Future Continuous describes actions that will be happening at a certain time in the future.

It emphasizes the duration of an activity in the future.`,

  formula: `Subject + will be + Verb-ing`,

  tips: [
    "Always use will be.",
    "Follow with verb-ing.",
    "Use for future ongoing activities.",
    "Often used with future time expressions.",
    "Focus on duration."
  ],

  commonMistakes: [
    {
      wrong: "I will be study tomorrow.",
      correct: "I will be studying tomorrow."
    },
    {
      wrong: "She will studying.",
      correct: "She will be studying."
    }
  ],

  examples: [
    {
      sentence: "I will be working tomorrow morning.",
      translation: "Saya akan sedang bekerja besok pagi."
    },
    {
      sentence: "They will be traveling next week.",
      translation: "Mereka akan sedang bepergian minggu depan."
    },
    {
      sentence: "She will be studying tonight.",
      translation: "Dia akan sedang belajar malam ini."
    },
    {
      sentence: "We will be waiting for you.",
      translation: "Kami akan sedang menunggumu."
    },
    {
      sentence: "The team will be practicing tomorrow.",
      translation: "Tim akan sedang berlatih besok."
    }
  ]
},
{
  slug: "future-perfect",
  title: "Future Perfect",
  icon: "🏁",
  category: "Tenses",

  description:
    "Learn how to talk about actions completed before a future time.",

  explanation: `Future Perfect describes actions that will be completed before a certain point in the future.

It is useful for deadlines, goals, and future achievements.`,

  formula: `Subject + will have + Verb 3`,

  tips: [
    "Always use will have.",
    "Follow with Verb 3.",
    "Think about completion.",
    "Use future deadlines.",
    "Learn irregular Verb 3 forms."
  ],

  commonMistakes: [
    {
      wrong: "I will have finish.",
      correct: "I will have finished."
    },
    {
      wrong: "She will has completed.",
      correct: "She will have completed."
    }
  ],

  examples: [
    {
      sentence: "I will have finished the project by Friday.",
      translation: "Saya akan telah menyelesaikan proyek pada hari Jumat."
    },
    {
      sentence: "She will have graduated next year.",
      translation: "Dia akan telah lulus tahun depan."
    },
    {
      sentence: "They will have arrived before noon.",
      translation: "Mereka akan telah tiba sebelum siang."
    },
    {
      sentence: "We will have completed the work.",
      translation: "Kami akan telah menyelesaikan pekerjaan."
    },
    {
      sentence: "He will have saved enough money.",
      translation: "Dia akan telah menabung cukup uang."
    }
  ]
},  
{
  slug: "synonyms-antonyms",
  title: "Synonyms & Antonyms",
  icon: "🔄",
  category: "Vocabulary",

  description:
    "Learn words with similar and opposite meanings.",

  explanation: `Synonyms are words that have similar meanings.

Antonyms are words that have opposite meanings.

Learning synonyms and antonyms improves vocabulary, reading comprehension, and writing skills.`,

  formula: `Synonym = Similar Meaning
Antonym = Opposite Meaning`,

  tips: [
    "Learn words in groups.",
    "Practice using synonyms in sentences.",
    "Use antonyms to expand vocabulary.",
    "Read regularly to discover new words.",
    "Create your own vocabulary notebook."
  ],

  commonMistakes: [
    {
      wrong: "Big and small are synonyms.",
      correct: "Big and small are antonyms."
    },
    {
      wrong: "Happy and joyful are antonyms.",
      correct: "Happy and joyful are synonyms."
    }
  ],

  examples: [
    { sentence: "Big = Large", translation: "Besar = Besar" },
    { sentence: "Small = Tiny", translation: "Kecil = Sangat kecil" },
    { sentence: "Happy ↔ Sad", translation: "Bahagia ↔ Sedih" },
    { sentence: "Fast ↔ Slow", translation: "Cepat ↔ Lambat" },
    { sentence: "Begin = Start", translation: "Mulai = Memulai" }
  ]
},
{
  slug: "occupations",
  title: "Occupations",
  icon: "💼",
  category: "Vocabulary",

  description:
    "Learn common job and profession vocabulary.",

  explanation: `Occupation means a person's job or profession.

Knowing occupation vocabulary helps in daily conversations, interviews, and reading materials.`,

  formula: `Person + Occupation`,

  tips: [
    "Learn pronunciation carefully.",
    "Practice introducing occupations.",
    "Use occupations in simple sentences.",
    "Remember common workplace vocabulary.",
    "Associate jobs with daily activities."
  ],

  commonMistakes: [
    {
      wrong: "He is doctor.",
      correct: "He is a doctor."
    },
    {
      wrong: "She is an teacher.",
      correct: "She is a teacher."
    }
  ],

  examples: [
    {
      sentence: "My father is a doctor.",
      translation: "Ayah saya seorang dokter."
    },
    {
      sentence: "She works as a teacher.",
      translation: "Dia bekerja sebagai guru."
    },
    {
      sentence: "The pilot flies airplanes.",
      translation: "Pilot menerbangkan pesawat."
    },
    {
      sentence: "My brother is an engineer.",
      translation: "Saudara laki-laki saya seorang insinyur."
    },
    {
      sentence: "The chef is cooking dinner.",
      translation: "Koki sedang memasak makan malam."
    }
  ]
},
{
  slug: "places-buildings",
  title: "Places & Buildings",
  icon: "🏢",
  category: "Vocabulary",

  description:
    "Learn vocabulary for common places and buildings.",

  explanation: `Place vocabulary is important for travel, directions, and daily communication.

These words are commonly used when describing locations and giving directions.`,

  formula: `Place + Purpose`,

  tips: [
    "Associate places with activities.",
    "Practice asking for directions.",
    "Use place vocabulary in conversations.",
    "Learn common public buildings.",
    "Read maps in English."
  ],

  commonMistakes: [
    {
      wrong: "I am going to hospital.",
      correct: "I am going to the hospital."
    },
    {
      wrong: "The bank is in left.",
      correct: "The bank is on the left."
    }
  ],

  examples: [
    {
      sentence: "The bank is near the school.",
      translation: "Bank berada dekat sekolah."
    },
    {
      sentence: "She works at a hospital.",
      translation: "Dia bekerja di rumah sakit."
    },
    {
      sentence: "The library is very quiet.",
      translation: "Perpustakaan sangat tenang."
    },
    {
      sentence: "We met at the restaurant.",
      translation: "Kami bertemu di restoran."
    },
    {
      sentence: "The airport is crowded today.",
      translation: "Bandara ramai hari ini."
    }
  ]
},
{
  slug: "common-verbs",
  title: "Common Verbs",
  icon: "🏃",
  category: "Vocabulary",

  description:
    "Learn the most frequently used English verbs.",

  explanation: `Verbs are action words.

Learning common verbs helps you understand and create thousands of sentences in English.`,

  formula: `Subject + Verb + Object`,

  tips: [
    "Master common verbs first.",
    "Practice daily conversations.",
    "Learn verb forms.",
    "Use verbs in complete sentences.",
    "Review irregular verbs."
  ],

  commonMistakes: [
    {
      wrong: "She go to school.",
      correct: "She goes to school."
    },
    {
      wrong: "I goed home.",
      correct: "I went home."
    }
  ],

  examples: [
    {
      sentence: "I eat breakfast every morning.",
      translation: "Saya makan sarapan setiap pagi."
    },
    {
      sentence: "She reads books daily.",
      translation: "Dia membaca buku setiap hari."
    },
    {
      sentence: "They play football together.",
      translation: "Mereka bermain sepak bola bersama."
    },
    {
      sentence: "We study English every night.",
      translation: "Kami belajar bahasa Inggris setiap malam."
    },
    {
      sentence: "He drives to work.",
      translation: "Dia mengemudi ke tempat kerja."
    }
  ]
},
{
  slug: "common-expressions",
  title: "Common Expressions",
  icon: "💬",
  category: "Vocabulary",

  description:
    "Learn useful expressions used in daily conversations.",

  explanation: `Expressions are groups of words frequently used in everyday communication.

They help you sound more natural and fluent.`,

  formula: `Expression + Situation`,

  tips: [
    "Memorize common expressions.",
    "Use them in conversations.",
    "Practice pronunciation.",
    "Listen to native speakers.",
    "Learn context, not just translation."
  ],

  commonMistakes: [
    {
      wrong: "How are you? = Apa kabar kamu?",
      correct: "How are you? = Apa kabar?"
    },
    {
      wrong: "Thank you very much = Terima kasih banyak sekali kamu.",
      correct: "Thank you very much = Terima kasih banyak."
    }
  ],

  examples: [
    {
      sentence: "How are you?",
      translation: "Apa kabar?"
    },
    {
      sentence: "Nice to meet you.",
      translation: "Senang bertemu denganmu."
    },
    {
      sentence: "Thank you very much.",
      translation: "Terima kasih banyak."
    },
    {
      sentence: "See you later.",
      translation: "Sampai jumpa nanti."
    },
    {
      sentence: "Have a nice day.",
      translation: "Semoga harimu menyenangkan."
    }
  ]
},
{
  slug: "sentence-structure",
  title: "Sentence Structure",
  icon: "🏗️",
  category: "Writing",

  description:
    "Learn how to build clear and correct English sentences.",

  explanation: `Sentence structure refers to how words are arranged in a sentence.

The most common English structure is:

Subject + Verb + Object

A good sentence should contain a clear subject and verb. Understanding sentence structure helps improve both writing and speaking.`,

  formula: `Subject + Verb + Object`,

  tips: [
    "Start with a simple sentence.",
    "Identify the subject first.",
    "Choose the correct verb.",
    "Add objects when necessary.",
    "Avoid incomplete sentences."
  ],

  commonMistakes: [
    {
      wrong: "Going to school every day.",
      correct: "I go to school every day."
    },
    {
      wrong: "She happy.",
      correct: "She is happy."
    }
  ],

  examples: [
    {
      sentence: "I read books every day.",
      translation: "Saya membaca buku setiap hari."
    },
    {
      sentence: "She likes coffee.",
      translation: "Dia menyukai kopi."
    },
    {
      sentence: "They play football.",
      translation: "Mereka bermain sepak bola."
    },
    {
      sentence: "We study English.",
      translation: "Kami belajar bahasa Inggris."
    },
    {
      sentence: "He drives a car.",
      translation: "Dia mengendarai mobil."
    }
  ]
},
{
  slug: "punctuation",
  title: "Punctuation",
  icon: "✒️",
  category: "Writing",

  description:
    "Learn how punctuation improves clarity and meaning in writing.",

  explanation: `Punctuation marks help organize sentences and make writing easier to understand.

Common punctuation marks:
• Period (.)
• Comma (,)
• Question Mark (?)
• Exclamation Mark (!)
• Colon (:)
• Semicolon (;)

Correct punctuation makes writing professional and easy to read.`,

  formula: `Sentence + Proper Punctuation`,

  tips: [
    "End statements with a period.",
    "Use commas to separate ideas.",
    "Use question marks for questions.",
    "Avoid excessive punctuation.",
    "Proofread before publishing."
  ],

  commonMistakes: [
    {
      wrong: "How are you.",
      correct: "How are you?"
    },
    {
      wrong: "I bought apples oranges bananas.",
      correct: "I bought apples, oranges, bananas."
    }
  ],

  examples: [
    {
      sentence: "Where are you going?",
      translation: "Kamu mau ke mana?"
    },
    {
      sentence: "I like coffee, tea, and juice.",
      translation: "Saya suka kopi, teh, dan jus."
    },
    {
      sentence: "What a beautiful day!",
      translation: "Hari yang indah!"
    },
    {
      sentence: "She is my sister.",
      translation: "Dia adalah saudara perempuan saya."
    }
  ]
},
{
  slug: "capitalization",
  title: "Capitalization",
  icon: "🔠",
  category: "Writing",

  description:
    "Learn when to use capital letters in English.",

  explanation: `Capitalization is the use of uppercase letters.

Capital letters are used:
• At the beginning of sentences
• For names
• For countries and cities
• For days and months
• For titles

Proper capitalization makes writing look correct and professional.`,

  formula: `Capital Letter + Proper Noun`,

  tips: [
    "Always capitalize names.",
    "Capitalize the first word of a sentence.",
    "Capitalize countries and cities.",
    "Capitalize days and months.",
    "Check titles carefully."
  ],

  commonMistakes: [
    {
      wrong: "i live in indonesia.",
      correct: "I live in Indonesia."
    },
    {
      wrong: "my name is john.",
      correct: "My name is John."
    }
  ],

  examples: [
    {
      sentence: "I live in Indonesia.",
      translation: "Saya tinggal di Indonesia."
    },
    {
      sentence: "John is my friend.",
      translation: "John adalah teman saya."
    },
    {
      sentence: "We visited Jakarta.",
      translation: "Kami mengunjungi Jakarta."
    },
    {
      sentence: "Monday is my favorite day.",
      translation: "Senin adalah hari favorit saya."
    }
  ]
},
{
  slug: "essay-structure",
  title: "Essay Structure",
  icon: "📄",
  category: "Writing",

  description:
    "Learn how to organize essays effectively.",

  explanation: `A good essay is organized into three main parts:

1. Introduction
2. Body
3. Conclusion

The introduction presents the topic.

The body explains ideas and provides examples.

The conclusion summarizes the main points.`,

  formula: `Introduction → Body → Conclusion`,

  tips: [
    "Plan before writing.",
    "Use paragraphs clearly.",
    "Support ideas with examples.",
    "Stay focused on the topic.",
    "Write a strong conclusion."
  ],

  commonMistakes: [
    {
      wrong: "Jumping between unrelated ideas.",
      correct: "Organize ideas logically."
    },
    {
      wrong: "No conclusion.",
      correct: "Always include a conclusion."
    }
  ],

  examples: [
    {
      sentence: "Introduction: Technology has changed modern life.",
      translation: "Pendahuluan: Teknologi telah mengubah kehidupan modern."
    },
    {
      sentence: "Body: Smartphones improve communication.",
      translation: "Isi: Smartphone meningkatkan komunikasi."
    },
    {
      sentence: "Conclusion: Technology provides many benefits.",
      translation: "Kesimpulan: Teknologi memberikan banyak manfaat."
    }
  ]
},
{
  slug: "email-writing",
  title: "Email Writing",
  icon: "📧",
  category: "Writing",

  description:
    "Learn how to write professional and effective emails.",

  explanation: `Email writing is an important communication skill.

A professional email usually includes:

• Greeting
• Opening
• Main message
• Closing
• Signature

Clear and polite emails leave a positive impression.`,

  formula: `Greeting → Message → Closing → Signature`,

  tips: [
    "Use a clear subject line.",
    "Be polite and concise.",
    "Check grammar before sending.",
    "Avoid slang in professional emails.",
    "Always include a closing."
  ],

  commonMistakes: [
    {
      wrong: "Send me file now.",
      correct: "Could you please send me the file?"
    },
    {
      wrong: "Hi.",
      correct: "Dear Mr. Smith,"
    }
  ],

  examples: [
    {
      sentence: "Dear Sir/Madam,",
      translation: "Yth. Bapak/Ibu,"
    },
    {
      sentence: "I am writing regarding...",
      translation: "Saya menulis terkait..."
    },
    {
      sentence: "Thank you for your time.",
      translation: "Terima kasih atas waktunya."
    },
    {
      sentence: "Best regards,",
      translation: "Hormat saya,"
    }
  ]
},
];