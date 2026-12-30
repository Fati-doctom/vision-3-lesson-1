// ==================== داده‌های برنامه ====================

const READING_TEXT = `On a spring morning, an old woman was sitting on the sofa in her house. Her young son was reading a newspaper. Suddenly a pigeon sat on the window.
The mother asked her son quietly, "What is this?" The son replied: "It is a pigeon". After a few minutes, she asked her son for the second time, "What is this?" The son said, "Mom, I have just told you, 'It's a pigeon, a pigeon'". After a little while, the old mother asked her son for the third time, "What is this?" This time the son shouted at his mother, "Why do you keep asking me the same question again and again? Are you hard of hearing?"
A little later, the mother went to her room and came back with an old diary. She said, "My dear son, I bought this diary when you were born". Then, she opened a page and kindly asked her son to read that page. The son looked at the page, paused and started reading it aloud:
Today my little son was sitting on my lap, when a pigeon sat on the window. My son asked me what it was 15 times, and I replied to him all 15 times that it was a pigeon. I hugged him lovingly each time when he asked me the same question again and again. I did not feel angry at all. I was actually feeling happy for my lovely child.
Suddenly the son burst into tears, hugged his old mother and said repeatedly, "Mom, mom, forgive me; please forgive me." The old woman hugged her son, kissed him and said calmly, "We must care for those who once cared for us. We all know how parents cared for their children for every little thing. Children must love them, respect them, and care for them" .`;

const CONVERSATION_TEXT = `Sara has been in the Children's Medical Center for a week. She has caught a terrible flu. The doctor told her to stay there to get better. There is a photograph of an old man on the wall. While the nurse is taking her temperature, they start talking.
Sara: Excuse me, who is that man in the picture?
Nurse: Oh, don't you know him? Have you ever heard of Dr. Mohammad Gharib?
Sara: I guess I have only seen his name in my English book, but I'm not sure about it.
Nurse: Dr. Gharib was a famous physician.
Sara: Oh,… can you tell me a little about his life?
Nurse: Dr. Gharib was born in Tehran in 1288. After receiving his diploma, he went abroad to study medicine. In 1316, he became a physician and then came back to his homeland. In 1347, this center was founded by Dr. Gharib and one of his close friends.
Sara: Really? I didn't know that.
Nurse: Dr. Gharib was also a generous man. He spared no pains to cure sick children. He was very friendly and helpful to poor families. Not surprisingly, he was regarded as a dedicated physician.
Sara: It's a pity! I didn't know such a great man.
Nurse: He was known as a distinguished university professor, too. The first Persian textbook on children's diseases was written by him. He taught medicine to thousands of students.
Sara: Oh, what a great man he was!
Nurse: By the way, it might be interesting to know that your physician was one of Dr. Gharib's students!`;

// ---------- جملات ریدینگ با معنی و کلمات کلیدی ----------
const READING_SENTENCES = [
  {
    en: "On a spring morning, an old woman was sitting on the sofa in her house.",
    fa: "در یک صبح بهاری، زن پیری روی مبل در خانه‌اش نشسته بود.",
    words: { "spring": "بهار", "morning": "صبح", "old woman": "زن پیر", "sitting": "نشسته", "sofa": "مبل" }
  },
  {
    en: "Her young son was reading a newspaper.",
    fa: "پسر جوانش در حال خواندن روزنامه بود.",
    words: { "young": "جوان", "son": "پسر", "reading": "خواندن", "newspaper": "روزنامه" }
  },
  {
    en: "Suddenly a pigeon sat on the window.",
    fa: "ناگهان کبوتری روی پنجره نشست.",
    words: { "suddenly": "ناگهان", "pigeon": "کبوتر", "window": "پنجره", "sat": "نشست" }
  },
  {
    en: "The mother asked her son quietly, \"What is this?\"",
    fa: "مادر با آرامش از پسرش پرسید: «این چیست؟»",
    words: { "asked": "پرسید", "quietly": "آرام، بی‌صدا", "what": "چه" }
  },
  {
    en: "The son replied: \"It is a pigeon\".",
    fa: "پسر پاسخ داد: «این یک کبوتر است».",
    words: { "replied": "پاسخ داد", "pigeon": "کبوتر" }
  },
  {
    en: "After a few minutes, she asked her son for the second time, \"What is this?\"",
    fa: "پس از چند دقیقه، برای بار دوم از پسرش پرسید: «این چیست؟»",
    words: { "few": "چند", "minutes": "دقیقه", "second time": "بار دوم" }
  },
  {
    en: "The son said, \"Mom, I have just told you, 'It's a pigeon, a pigeon'\".",
    fa: "پسر گفت: «مامان، همین الان بهت گفتم، این یک کبوتر است، یک کبوتر».",
    words: { "just": "همین الان", "told": "گفتم", "pigeon": "کبوتر" }
  },
  {
    en: "After a little while, the old mother asked her son for the third time, \"What is this?\"",
    fa: "پس از مدتی کوتاه، مادر پیر برای بار سوم از پسرش پرسید: «این چیست؟»",
    words: { "little while": "مدتی کوتاه", "third time": "بار سوم" }
  },
  {
    en: "This time the son shouted at his mother, \"Why do you keep asking me the same question again and again? Are you hard of hearing?\"",
    fa: "این بار پسر سر مادرش فریاد زد: «چرا مدام یک سؤال را از من می‌پرسی؟ آیا سنگین گوش هستی؟»",
    words: { "shouted": "فریاد زد", "keep asking": "مدام پرسیدن", "same question": "همان سؤال", "again and again": "بارها و بارها", "hard of hearing": "کم‌شنوا، سنگین‌گوش" }
  },
  {
    en: "A little later, the mother went to her room and came back with an old diary.",
    fa: "کمی بعد، مادر به اتاقش رفت و با یک دفتر خاطرات قدیمی بازگشت.",
    words: { "a little later": "کمی بعد", "went": "رفت", "came back": "بازگشت", "old": "قدیمی", "diary": "دفتر خاطرات" }
  },
  {
    en: "She said, \"My dear son, I bought this diary when you were born\".",
    fa: "گفت: «پسر عزیزم، من این دفتر خاطرات را وقتی به دنیا آمدی خریدم».",
    words: { "dear": "عزیز", "bought": "خریدم", "born": "متولد شد" }
  },
  {
    en: "Then, she opened a page and kindly asked her son to read that page.",
    fa: "سپس صفحه‌ای را باز کرد و با مهربانی از پسرش خواست آن صفحه را بخواند.",
    words: { "opened": "باز کرد", "page": "صفحه", "kindly": "مهربانانه", "read": "بخواند" }
  },
  {
    en: "The son looked at the page, paused and started reading it aloud:",
    fa: "پسر به صفحه نگاه کرد، مکث کرد و شروع به خواندن آن با صدای بلند کرد:",
    words: { "looked": "نگاه کرد", "paused": "مکث کرد", "started": "شروع کرد", "aloud": "با صدای بلند" }
  },
  {
    en: "Today my little son was sitting on my lap, when a pigeon sat on the window.",
    fa: "امروز پسر کوچکم روی دامنم نشسته بود که کبوتری روی پنجره نشست.",
    words: { "little": "کوچک", "lap": "دامن، آغوش", "pigeon": "کبوتر", "window": "پنجره" }
  },
  {
    en: "My son asked me what it was 15 times, and I replied to him all 15 times that it was a pigeon.",
    fa: "پسرم ۱۵ بار از من پرسید آن چیست و من هر ۱۵ بار به او پاسخ دادم که یک کبوتر است.",
    words: { "times": "بارها", "replied": "پاسخ دادم", "pigeon": "کبوتر" }
  },
  {
    en: "I hugged him lovingly each time when he asked me the same question again and again.",
    fa: "هر بار که همان سؤال را بارها و بارها می‌پرسید، او را با عشق در آغوش می‌گرفتم.",
    words: { "hugged": "در آغوش گرفتم", "lovingly": "عاشقانه، با محبت", "same question": "همان سؤال" }
  },
  {
    en: "I did not feel angry at all.",
    fa: "اصلاً احساس عصبانیت نکردم.",
    words: { "angry": "عصبانی", "at all": "اصلاً" }
  },
  {
    en: "I was actually feeling happy for my lovely child.",
    fa: "در واقع برای فرزند دوست‌داشتنی‌ام احساس خوشحالی می‌کردم.",
    words: { "actually": "در واقع", "happy": "خوشحال", "lovely": "دوست‌داشتنی", "child": "کودک" }
  },
  {
    en: "Suddenly the son burst into tears, hugged his old mother and said repeatedly, \"Mom, mom, forgive me; please forgive me.\"",
    fa: "ناگهان پسر به گریه افتاد، مادر پیرش را در آغوش گرفت و مکرراً گفت: «مامان، مامان، مرا ببخش؛ خواهش می‌کنم مرا ببخش.»",
    words: { "burst into tears": "به گریه افتاد", "hugged": "در آغوش گرفت", "repeatedly": "مکرراً", "forgive": "ببخش" }
  },
  {
    en: "The old woman hugged her son, kissed him and said calmly, \"We must care for those who once cared for us.\"",
    fa: "زن پیر پسرش را در آغوش گرفت، او را بوسید و آرام گفت: «ما باید از کسانی که زمانی از ما مراقبت کردند مراقبت کنیم.»",
    words: { "hugged": "در آغوش گرفت", "kissed": "بوسید", "calmly": "آرام", "care for": "مراقبت کردن" }
  },
  {
    en: "We all know how parents cared for their children for every little thing.",
    fa: "همه ما می‌دانیم که والدین چگونه برای هر چیز کوچکی از فرزندانشان مراقبت کردند.",
    words: { "parents": "والدین", "cared for": "مراقبت کردند", "children": "فرزندان", "little thing": "چیز کوچک" }
  },
  {
    en: "Children must love them, respect them, and care for them.",
    fa: "فرزندان باید آن‌ها را دوست بدارند، به آن‌ها احترام بگذارند و از آن‌ها مراقبت کنند.",
    words: { "love": "دوست داشتن", "respect": "احترام گذاشتن", "care for": "مراقبت کردن" }
  }
];

// ---------- جملات مکالمه با معنی و کلمات کلیدی ----------
const CONVERSATION_SENTENCES = [
  {
    en: "Sara has been in the Children's Medical Center for a week.",
    fa: "سارا یک هفته است که در مرکز پزشکی کودکان بستری است.",
    words: { "has been": "بوده است", "medical center": "مرکز پزشکی", "week": "هفته" }
  },
  {
    en: "She has caught a terrible flu.",
    fa: "او به آنفلوانزای شدیدی مبتلا شده است.",
    words: { "caught": "مبتلا شد", "terrible": "شدید، وحشتناک", "flu": "آنفلوانزا" }
  },
  {
    en: "The doctor told her to stay there to get better.",
    fa: "پزشک به او گفت که برای بهتر شدن آنجا بماند.",
    words: { "doctor": "پزشک", "stay": "ماندن", "get better": "بهتر شدن" }
  },
  {
    en: "There is a photograph of an old man on the wall.",
    fa: "عکسی از یک مرد پیر روی دیوار است.",
    words: { "photograph": "عکس", "old man": "مرد پیر", "wall": "دیوار" }
  },
  {
    en: "While the nurse is taking her temperature, they start talking.",
    fa: "در حالی که پرستار دمای بدن او را می‌گیرد، آن‌ها شروع به صحبت می‌کنند.",
    words: { "nurse": "پرستار", "temperature": "دما، تب", "start talking": "شروع به صحبت کردن" }
  },
  {
    en: "Sara: Excuse me, who is that man in the picture?",
    fa: "سارا: ببخشید، آن مرد در تصویر کیست؟",
    words: { "excuse me": "ببخشید", "picture": "تصویر" }
  },
  {
    en: "Nurse: Oh, don't you know him? Have you ever heard of Dr. Mohammad Gharib?",
    fa: "پرستار: اوه، او را نمی‌شناسی؟ آیا تا به حال نام دکتر محمد قریب را شنیده‌ای؟",
    words: { "heard of": "شنیده‌ای از", "ever": "تا به حال" }
  },
  {
    en: "Sara: I guess I have only seen his name in my English book, but I'm not sure about it.",
    fa: "سارا: حدس می‌زنم فقط نام او را در کتاب انگلیسی‌ام دیده‌ام، اما مطمئن نیستم.",
    words: { "guess": "حدس زدن", "only": "فقط", "sure": "مطمئن" }
  },
  {
    en: "Nurse: Dr. Gharib was a famous physician.",
    fa: "پرستار: دکتر قریب یک پزشک مشهور بود.",
    words: { "famous": "مشهور", "physician": "پزشک" }
  },
  {
    en: "Sara: Oh,… can you tell me a little about his life?",
    fa: "سارا: اوه... می‌توانی کمی درباره زندگی او به من بگویی؟",
    words: { "a little": "کمی", "life": "زندگی" }
  },
  {
    en: "Nurse: Dr. Gharib was born in Tehran in 1288.",
    fa: "پرستار: دکتر قریب در سال ۱۲۸۸ در تهران به دنیا آمد.",
    words: { "born": "متولد شد" }
  },
  {
    en: "After receiving his diploma, he went abroad to study medicine.",
    fa: "پس از دریافت دیپلم، برای تحصیل در رشته پزشکی به خارج رفت.",
    words: { "receiving": "دریافت کردن", "diploma": "دیپلم", "abroad": "خارج از کشور", "medicine": "پزشکی" }
  },
  {
    en: "In 1316, he became a physician and then came back to his homeland.",
    fa: "در سال ۱۳۱۶ پزشک شد و سپس به وطنش بازگشت.",
    words: { "became": "شد", "physician": "پزشک", "came back": "بازگشت", "homeland": "وطن" }
  },
  {
    en: "In 1347, this center was founded by Dr. Gharib and one of his close friends.",
    fa: "در سال ۱۳۴۷، این مرکز توسط دکتر قریب و یکی از دوستان نزدیکش تأسیس شد.",
    words: { "founded": "تأسیس شد", "center": "مرکز", "close friends": "دوستان نزدیک" }
  },
  {
    en: "Sara: Really? I didn't know that.",
    fa: "سارا: واقعاً؟ این را نمی‌دانستم.",
    words: { "really": "واقعاً", "didn't know": "نمی‌دانستم" }
  },
  {
    en: "Nurse: Dr. Gharib was also a generous man.",
    fa: "پرستار: دکتر قریب مرد سخاوتمندی هم بود.",
    words: { "also": "همچنین", "generous": "سخاوتمند" }
  },
  {
    en: "He spared no pains to cure sick children.",
    fa: "او برای درمان کودکان بیمار از هیچ تلاشی دریغ نکرد.",
    words: { "spared no pains": "از هیچ تلاشی دریغ نکرد", "cure": "درمان کردن", "sick": "بیمار" }
  },
  {
    en: "He was very friendly and helpful to poor families.",
    fa: "او بسیار خوش‌برخورد و به خانواده‌های فقیر کمک‌کننده بود.",
    words: { "friendly": "خوش‌برخورد", "helpful": "کمک‌کننده", "poor families": "خانواده‌های فقیر" }
  },
  {
    en: "Not surprisingly, he was regarded as a dedicated physician.",
    fa: "جای تعجب نیست که او به عنوان یک پزشک فداکار شناخته می‌شد.",
    words: { "not surprisingly": "جای تعجب نیست", "regarded as": "شناخته می‌شد به عنوان", "dedicated": "فداکار" }
  },
  {
    en: "Sara: It's a pity! I didn't know such a great man.",
    fa: "سارا: حیف است! من چنین مرد بزرگی را نمی‌شناختم.",
    words: { "it's a pity": "حیف است", "such a": "چنین", "great man": "مرد بزرگ" }
  },
  {
    en: "Nurse: He was known as a distinguished university professor, too.",
    fa: "پرستار: او به عنوان یک استاد برجسته دانشگاه نیز شناخته می‌شد.",
    words: { "known as": "شناخته شده به عنوان", "distinguished": "برجسته", "university professor": "استاد دانشگاه" }
  },
  {
    en: "The first Persian textbook on children's diseases was written by him.",
    fa: "اولین کتاب درسی فارسی درباره بیماری‌های کودکان توسط او نوشته شد.",
    words: { "first": "اولین", "Persian": "فارسی", "textbook": "کتاب درسی", "diseases": "بیماری‌ها" }
  },
  {
    en: "He taught medicine to thousands of students.",
    fa: "او پزشکی را به هزاران دانشجو آموزش داد.",
    words: { "taught": "آموزش داد", "thousands": "هزاران", "students": "دانشجویان" }
  },
  {
    en: "Sara: Oh, what a great man he was!",
    fa: "سارا: اوه، چه مرد بزرگی بود!",
    words: { "what a": "چه", "great man": "مرد بزرگ" }
  },
  {
    en: "Nurse: By the way, it might be interesting to know that your physician was one of Dr. Gharib's students!",
    fa: "پرستار: راستی، ممکن است جالب باشد بدانی که پزشک تو یکی از شاگردان دکتر قریب بود!",
    words: { "by the way": "راستی، ضمناً", "interesting": "جالب", "physician": "پزشک", "students": "شاگردان" }
  }
];

// ---------- فلش‌کارت‌ها (واژگان مهم) ----------
const FLASHCARDS = [
  { word: "pigeon", meaning: "کبوتر" },
  { word: "quietly", meaning: "آرام، بی‌صدا" },
  { word: "reply", meaning: "پاسخ دادن" },
  { word: "shout", meaning: "فریاد زدن" },
  { word: "hard of hearing", meaning: "کم‌شنوا" },
  { word: "diary", meaning: "دفتر خاطرات" },
  { word: "aloud", meaning: "با صدای بلند" },
  { word: "pause", meaning: "مکث کردن" },
  { word: "lap", meaning: "دامن، آغوش" },
  { word: "hug", meaning: "در آغوش گرفتن" },
  { word: "lovingly", meaning: "عاشقانه" },
  { word: "burst into tears", meaning: "به گریه افتادن" },
  { word: "repeatedly", meaning: "مکرراً" },
  { word: "forgive", meaning: "بخشیدن" },
  { word: "calmly", meaning: "آرام" },
  { word: "care for", meaning: "مراقبت کردن" },
  { word: "respect", meaning: "احترام گذاشتن" },
  { word: "physician", meaning: "پزشک" },
  { word: "temperature", meaning: "دما، تب" },
  { word: "hear of", meaning: "شنیدن درباره" },
  { word: "famous", meaning: "مشهور" },
  { word: "diploma", meaning: "دیپلم" },
  { word: "abroad", meaning: "خارج از کشور" },
  { word: "medicine", meaning: "پزشکی، دارو" },
  { word: "homeland", meaning: "وطن" },
  { word: "found (v.)", meaning: "تأسیس کردن" },
  { word: "generous", meaning: "سخاوتمند" },
  { word: "spare no pains", meaning: "از هیچ تلاشی دریغ نکردن" },
  { word: "cure", meaning: "درمان کردن" },
  { word: "friendly", meaning: "خوش‌برخورد" },
  { word: "helpful", meaning: "کمک‌کننده" },
  { word: "regard as", meaning: "به عنوان ... شناختن" },
  { word: "dedicated", meaning: "فداکار" },
  { word: "it's a pity", meaning: "حیف است" },
  { word: "distinguished", meaning: "برجسته" },
  { word: "professor", meaning: "استاد دانشگاه" },
  { word: "by the way", meaning: "راستی، ضمناً" }
];

// ---------- داده‌های بازی (دسته‌بندی شده) ----------
const GAME_DATA = {
  reading: {
    title: "📖 واژگان ریدینگ",
    pairs: [
      { word: "pigeon", def: "dove; a bird with a plump body" },
      { word: "quietly", def: "softly; in a low voice" },
      { word: "reply", def: "answer; respond" },
      { word: "shout", def: "yell; cry out loudly" },
      { word: "hard of hearing", def: "partially deaf" },
      { word: "diary", def: "journal; daily personal records" },
      { word: "aloud", def: "audibly; loud enough to be heard" },
      { word: "pause", def: "stop briefly; hesitate" },
      { word: "lap", def: "flat area formed by thighs when sitting" },
      { word: "hug", def: "embrace; hold closely" },
      { word: "lovingly", def: "affectionately; with great love" },
      { word: "burst into tears", def: "suddenly start crying" },
      { word: "repeatedly", def: "over and over; again and again" },
      { word: "forgive", def: "pardon; excuse" },
      { word: "calmly", def: "peacefully; without anger" },
      { word: "care for", def: "look after; take care of" },
      { word: "respect", def: "admire; show honor to" }
    ]
  },
  conversation: {
    title: "💬 واژگان مکالمه",
    pairs: [
      { word: "physician", def: "doctor; medical practitioner" },
      { word: "temperature", def: "body heat measure; fever level" },
      { word: "hear of", def: "know about; be informed of" },
      { word: "famous", def: "well-known; renowned" },
      { word: "diploma", def: "certificate; graduation document" },
      { word: "abroad", def: "overseas; in a foreign country" },
      { word: "medicine", def: "medical science" },
      { word: "homeland", def: "native country; motherland" },
      { word: "found (v.)", def: "establish; set up" },
      { word: "generous", def: "kind-hearted; willing to give" },
      { word: "spare no pains", def: "make every effort" },
      { word: "cure", def: "heal; treat a disease" },
      { word: "friendly", def: "kind; amiable" },
      { word: "helpful", def: "supportive; useful" },
      { word: "regard as", def: "consider as; look upon as" },
      { word: "dedicated", def: "devoted; committed" },
      { word: "it's a pity", def: "it's a shame; too bad" },
      { word: "distinguished", def: "prominent; outstanding" },
      { word: "professor", def: "university teacher" },
      { word: "by the way", def: "incidentally; speaking of which" }
    ]
  },
  extras: {
    title: "✨ واژگان تکمیلی",
    pairs: [
      { word: "appreciation", def: "gratitude; thankfulness" },
      { word: "lower", def: "reduce; decrease" },
      { word: "blood pressure", def: "force of blood against artery walls" },
      { word: "kindness", def: "benevolence; generosity" },
      { word: "boost", def: "increase; raise" },
      { word: "strength", def: "power; vigor" },
      { word: "elderly", def: "aged; old" },
      { word: "teenager", def: "adolescent; youth" },
      { word: "successful", def: "accomplished; achieving goals" },
      { word: "advice", def: "guidance; recommendation" },
      { word: "improve", def: "enhance; make better" },
      { word: "take care of", def: "look after; attend to" },
      { word: "grandchild", def: "child of one's son or daughter" },
      { word: "increase", def: "raise; grow" },
      { word: "brain", def: "mind; organ of thought" },
      { word: "function", def: "operation; working" },
      { word: "memory", def: "recollection; ability to remember" },
      { word: "parent", def: "mother or father" },
      { word: "member", def: "participant; one of a group" },
      { word: "each other", def: "one another; mutually" },
      { word: "donate", def: "give; contribute" },
      { word: "polite", def: "courteous; well-mannered" },
      { word: "cruel", def: "merciless; heartless" },
      { word: "lazy", def: "idle; unwilling to work" },
      { word: "loving", def: "affectionate; caring" },
      { word: "careful", def: "cautious; attentive" }
    ]
  },
  additional: {
    title: "📚 واژگان تکمیلی درس",
    pairs: [
      { word: "grateful", def: "thankful; appreciative" },
      { word: "worthy", def: "deserving; valuable" },
      { word: "deserve", def: "merit; be entitled to" },
      { word: "pity", def: "sympathy; compassion" },
      { word: "failure", def: "lack of success; defeat" },
      { word: "meaningful", def: "significant; purposeful" },
      { word: "proud", def: "pleased; honored" },
      { word: "common", def: "usual; widespread" },
      { word: "ordinary", def: "normal; regular" },
      { word: "emotion", def: "feeling; sentiment" },
      { word: "sick", def: "ill; unwell" },
      { word: "poor", def: "needy; lacking money" },
      { word: "university", def: "college; higher education" },
      { word: "textbook", def: "course book; manual" },
      { word: "disease", def: "illness; sickness" },
      { word: "patient", def: "person receiving medical care" },
      { word: "nurse", def: "caregiver; medical assistant" }
    ]
  }
};
