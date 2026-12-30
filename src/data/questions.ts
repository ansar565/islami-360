export type Difficulty = "easy" | "medium" | "hard";

export type CategoryId =
  | "quran"
  | "seerah"
  | "pillars"
  | "sahaba"
  | "history"
  | "duas"
  | "ramadan"
  | "manners";

export interface Question {
  id: number;
  cat: CategoryId;
  diff: Difficulty;
  q: string;
  options: string[];
  a: number;
  why?: string;
}

export const QUESTION_BANK: Question[] = [
  /* ------------------------------ QURAN ------------------------------ */
  { id: 1, cat: "quran", diff: "easy", q: "How many surahs (chapters) are in the Noble Quran?", options: ["99", "114", "124", "30"], a: 1, why: "The Quran has 114 surahs, from Al-Fatihah to An-Nas." },
  { id: 2, cat: "quran", diff: "easy", q: "What is the FIRST surah of the Quran?", options: ["Al-Baqarah", "Ya-Sin", "Al-Fatihah", "An-Nas"], a: 2, why: "Al-Fatihah, 'The Opening', is recited in every unit of prayer." },
  { id: 3, cat: "quran", diff: "easy", q: "Which angel delivered the revelation to Prophet Muhammad ﷺ?", options: ["Mikail", "Israfil", "Jibril", "Malik"], a: 2, why: "Jibril (Gabriel) was the trusted angel of revelation." },
  { id: 4, cat: "quran", diff: "easy", q: "How many verses are in Surah Al-Fatihah?", options: ["5", "6", "7", "10"], a: 2, why: "Seven verses — Al-Fatihah is also called 'As-Sab' Al-Mathani'." },
  { id: 5, cat: "quran", diff: "medium", q: "Which surah is the LONGEST in the Quran?", options: ["Al-Imran", "An-Nisa", "Al-Baqarah", "Al-Ma'idah"], a: 2, why: "Al-Baqarah has 286 verses." },
  { id: 6, cat: "quran", diff: "medium", q: "Which surah is the SHORTEST in the Quran?", options: ["Al-Asr", "Al-Kawthar", "Al-Ikhlas", "An-Nasr"], a: 1, why: "Al-Kawthar has only 3 short verses." },
  { id: 7, cat: "quran", diff: "medium", q: "Which surah does NOT begin with 'Bismillah ar-Rahman ar-Rahim'?", options: ["At-Tawbah", "Al-Anfal", "Yunus", "Hud"], a: 0, why: "At-Tawbah (Bara'ah) is unique — it starts without the Basmalah." },
  { id: 8, cat: "quran", diff: "medium", q: "Ayat al-Kursi, the greatest verse, is found in which surah?", options: ["Al-Imran", "Al-Baqarah", "An-Nur", "Al-Mulk"], a: 1, why: "It is verse 255 of Surah Al-Baqarah." },
  { id: 9, cat: "quran", diff: "medium", q: "Over how many years was the Quran revealed?", options: ["10 years", "13 years", "23 years", "40 years"], a: 2, why: "Revealed over 23 years, in Makkah and Madinah." },
  { id: 10, cat: "quran", diff: "medium", q: "Which surah is known as the 'Heart of the Quran'?", options: ["Ya-Sin", "Ar-Rahman", "Al-Waqi'ah", "Al-Kahf"], a: 0, why: "Ya-Sin is often called 'the heart of the Quran'." },
  { id: 11, cat: "quran", diff: "hard", q: "Surah Al-Fatihah is also known as 'Umm al-Kitab'. What does that mean?", options: ["The closing book", "Mother of the Book", "Book of Light", "The protected book"], a: 1, why: "'Umm' means mother/source — it summarises the whole Quran." },
  { id: 12, cat: "quran", diff: "hard", q: "Which surah is named after a METAL?", options: ["Al-Fil", "Al-Hadid", "Al-Layl", "Ad-Duha"], a: 1, why: "Al-Hadid means 'The Iron'." },
  { id: 13, cat: "quran", diff: "hard", q: "The story of the People of the Cave (Ashab al-Kahf) appears in which surah?", options: ["Al-Kahf", "Al-Hajj", "Maryam", "Ta-Ha"], a: 0, why: "Surah Al-Kahf, verse 9 onwards." },
  { id: 14, cat: "quran", diff: "hard", q: "Which surah is recited for protection and mentions three Attributes of Allah in only 4 verses?", options: ["Al-Falaq", "An-Nas", "Al-Ikhlas", "Al-Fil"], a: 2, why: "Al-Ikhlas — Allah is One, Self-Sufficient, and has no partner or offspring." },
  { id: 15, cat: "quran", diff: "easy", q: "Where was the FIRST revelation received?", options: ["Cave of Thawr", "Cave of Hira", "Mount Arafat", "Masjid al-Haram"], a: 1, why: "Cave of Hira on Jabal an-Nur, near Makkah." },

  /* -------------------------- PROPHETS & SEERAH -------------------------- */
  { id: 16, cat: "seerah", diff: "easy", q: "In which city was Prophet Muhammad ﷺ born?", options: ["Madinah", "Ta'if", "Makkah", "Jerusalem"], a: 2, why: "He was born in Makkah in the Year of the Elephant (570 CE)." },
  { id: 17, cat: "seerah", diff: "easy", q: "What were the first revealed words?", options: ["Iqra / Read", "Alhamdulillah", "Qul huwa Allahu ahad", "Ya ayyuhal-muddaththir"], a: 0, why: "'Iqra bismi rabbika...' — the opening of Surah Al-'Alaq." },
  { id: 18, cat: "seerah", diff: "easy", q: "How old was the Prophet ﷺ when prophethood began?", options: ["25", "30", "40", "63"], a: 2, why: "He was 40 years old when Jibril brought the first revelation." },
  { id: 19, cat: "seerah", diff: "easy", q: "Which prophet built the great Ark?", options: ["Ibrahim", "Nuh", "Hud", "Salih"], a: 1, why: "Nuh (Noah) built the Ark by Allah's command." },
  { id: 20, cat: "seerah", diff: "easy", q: "The Hijrah (migration) went from Makkah to which city?", options: ["Madinah", "Abyssinia", "Ta'if", "Kufah"], a: 0, why: "Yathrib became known as Madinah an-Nabi — the Prophet's city." },
  { id: 21, cat: "seerah", diff: "easy", q: "Who was the first man and the first prophet?", options: ["Adam", "Idris", "Shith", "Nuh"], a: 0, why: "Adam, alayhi as-salam, father of humanity." },
  { id: 22, cat: "seerah", diff: "medium", q: "Which prophet is called 'Khalilullah' — the intimate friend of Allah?", options: ["Musa", "Ibrahim", "Isa", "Yusuf"], a: 1, why: "Ibrahim, alayhi as-salam, the friend of Allah." },
  { id: 23, cat: "seerah", diff: "medium", q: "Which prophet was sent to the people of Thamud with a she-camel?", options: ["Hud", "Salih", "Shu'ayb", "Lut"], a: 1, why: "Salih called them to believe and to spare the she-camel." },
  { id: 24, cat: "seerah", diff: "medium", q: "What was the name of the Prophet's ﷺ first and beloved wife?", options: ["A'ishah", "Khadijah", "Fatimah", "Hafsa"], a: 1, why: "Khadijah bint Khuwaylid, the first woman to believe in him." },
  { id: 25, cat: "seerah", diff: "medium", q: "Who was the Prophet's ﷺ wet nurse in the desert?", options: ["Halimah as-Sa'diyyah", "Aminah bint Wahb", "Fatimah bint Asad", "Sumayyah"], a: 0, why: "Halimah of Banu Sa'd nursed him in his infancy." },
  { id: 26, cat: "seerah", diff: "medium", q: "The Prophet's ﷺ night journey to the heavens is called…", options: ["Al-Isra wal-Mi'raj", "Al-Hijrah", "Al-Fath", "Al-Mi'raj only"], a: 0, why: "Al-Isra (to Jerusalem) and Al-Mi'raj (ascension through the heavens)." },
  { id: 27, cat: "seerah", diff: "medium", q: "Which uncle protected the young Prophet ﷺ in Makkah?", options: ["Hamzah", "Abbas", "Abu Talib", "Abu Lahab"], a: 2, why: "Abu Talib sheltered him for many years." },
  { id: 28, cat: "seerah", diff: "hard", q: "Which prophet is called 'Kalimullah' — the one Allah spoke to?", options: ["Musa", "Isa", "Yusuf", "Dawud"], a: 0, why: "Musa, alayhi as-salam, spoke with Allah directly." },
  { id: 29, cat: "seerah", diff: "hard", q: "Which prophet was swallowed by a great fish?", options: ["Yahya", "Yunus", "Ilyas", "Ayyub"], a: 1, why: "Yunus made tasbih in the belly of the fish and was delivered." },
  { id: 30, cat: "seerah", diff: "hard", q: "Which prophet was thrown into a fire that Allah made cool and safe?", options: ["Ibrahim", "Isma'il", "Yaqub", "Zakariyya"], a: 0, why: "'O fire, be cool and peace upon Ibrahim' — Quran 21:69." },
  { id: 31, cat: "seerah", diff: "hard", q: "In what year did the Battle of Badr take place (after Hijrah)?", options: ["1 AH", "2 AH", "5 AH", "8 AH"], a: 1, why: "Badr, 17 Ramadan 2 AH — 'the Day of Discrimination'." },
  { id: 32, cat: "seerah", diff: "hard", q: "Which prophet was given the Zabur (Psalms)?", options: ["Sulayman", "Dawud", "Isa", "Harun"], a: 1, why: "Dawud, alayhi as-salam, had a beautiful voice." },
  { id: 33, cat: "seerah", diff: "medium", q: "How old was the Prophet ﷺ when he passed away?", options: ["60", "63", "65", "70"], a: 1, why: "He passed away in 11 AH at the age of 63." },

  /* --------------------------- FIVE PILLARS --------------------------- */
  { id: 34, cat: "pillars", diff: "easy", q: "How many pillars does Islam have?", options: ["3", "4", "5", "7"], a: 2, why: "Shahadah, Salah, Zakat, Sawm and Hajj." },
  { id: 35, cat: "pillars", diff: "easy", q: "Which is the FIRST pillar of Islam?", options: ["Salah", "Shahadah", "Zakat", "Hajj"], a: 1, why: "The testimony of faith: La ilaha illa Allah, Muhammadun Rasul Allah." },
  { id: 36, cat: "pillars", diff: "easy", q: "How many obligatory prayers are there each day?", options: ["3", "4", "5", "6"], a: 2, why: "Fajr, Zuhr, Asr, Maghrib and Isha." },
  { id: 37, cat: "pillars", diff: "easy", q: "The pilgrimage to Makkah is called…", options: ["Umrah", "Ziyarah", "Hajj", "Tawaf"], a: 2, why: "Hajj — the fifth pillar, once in a lifetime for those able." },
  { id: 38, cat: "pillars", diff: "easy", q: "Muslims fast during which month?", options: ["Muharram", "Rajab", "Sha'ban", "Ramadan"], a: 3, why: "Ramadan, the ninth month of the Hijri calendar." },
  { id: 39, cat: "pillars", diff: "easy", q: "What is the call to prayer called?", options: ["Iqamah", "Adhan", "Talbiyah", "Takbir"], a: 1, why: "The Adhan, called by the muadhdhin." },
  { id: 40, cat: "pillars", diff: "medium", q: "How many rak'ahs are in the FARD part of Fajr?", options: ["2", "3", "4", "1"], a: 0, why: "Two rak'ahs of Fard after two sunnah." },
  { id: 41, cat: "pillars", diff: "medium", q: "How many rak'ahs are in the FARD part of Maghrib?", options: ["2", "3", "4", "5"], a: 1, why: "Three rak'ahs of Fard." },
  { id: 42, cat: "pillars", diff: "medium", q: "How many rak'ahs are in the FARD part of Isha?", options: ["2", "3", "4", "6"], a: 2, why: "Four rak'ahs of Fard." },
  { id: 43, cat: "pillars", diff: "medium", q: "What is the standard rate of Zakat on qualifying savings held for a year?", options: ["1%", "2.5%", "5%", "10%"], a: 1, why: "One-fortieth — 2.5% of nisab-qualifying wealth." },
  { id: 44, cat: "pillars", diff: "medium", q: "Which direction do Muslims face in prayer?", options: ["East", "The rising sun", "The Qiblah — the Kaaba", "Jerusalem"], a: 2, why: "The Qiblah in Makkah; early prayers first faced Jerusalem." },
  { id: 45, cat: "pillars", diff: "medium", q: "Zakat al-Fitr must be paid before which prayer?", options: ["Eid al-Fitr", "Eid al-Adha", "Jumu'ah", "Taraweeh"], a: 0, why: "It must reach the poor before the Eid al-Fitr prayer." },
  { id: 46, cat: "pillars", diff: "hard", q: "How many circuits make one complete Tawaf around the Kaaba?", options: ["5", "7", "10", "14"], a: 1, why: "Seven circuits, beginning at the Black Stone." },
  { id: 47, cat: "pillars", diff: "hard", q: "The Talbiyah 'Labbayk Allahumma labbayk' is recited during…", options: ["Salah", "Hajj and Umrah", "Ramadan nights", "Jumu'ah khutbah"], a: 1, why: "It is the pilgrim's chant of response to Allah's call." },
  { id: 48, cat: "pillars", diff: "hard", q: "Standing on the plain of ______ is the greatest pillar of Hajj.", options: ["Mina", "Muzdalifah", "Arafat", "Safa"], a: 2, why: "'Hajj is Arafat' — the Prophet ﷺ said." },
  { id: 49, cat: "pillars", diff: "hard", q: "Sawm (fasting) is which pillar of Islam?", options: ["Second", "Third", "Fourth", "Fifth"], a: 2, why: "Shahadah, Salah, Zakat, Sawm, then Hajj." },

  /* ------------------------------ SAHABA ------------------------------ */
  { id: 50, cat: "sahaba", diff: "easy", q: "Who was the FIRST caliph after the Prophet ﷺ?", options: ["Umar", "Abu Bakr", "Uthman", "Ali"], a: 1, why: "Abu Bakr as-Siddiq, may Allah be pleased with him." },
  { id: 51, cat: "sahaba", diff: "easy", q: "Who was the first WOMAN to accept Islam?", options: ["A'ishah", "Fatimah", "Khadijah", "Sumayyah"], a: 2, why: "Khadijah, wife of the Prophet ﷺ, believed instantly." },
  { id: 52, cat: "sahaba", diff: "easy", q: "Who was the second caliph of Islam?", options: ["Ali", "Uthman", "Umar ibn al-Khattab", "Mu'awiyah"], a: 2, why: "Umar ibn al-Khattab, called Al-Farooq." },
  { id: 53, cat: "sahaba", diff: "easy", q: "Who was the first muadhdhin — caller to prayer?", options: ["Bilal ibn Rabah", "Salman al-Farisi", "Ammar ibn Yasir", "Zayd ibn Thabit"], a: 0, why: "Bilal, whose voice was chosen by the Prophet ﷺ." },
  { id: 54, cat: "sahaba", diff: "easy", q: "Who was the daughter of the Prophet ﷺ who married Ali?", options: ["Zaynab", "Ruqayyah", "Umm Kulthum", "Fatimah"], a: 3, why: "Fatimah az-Zahra, leader of the women of Paradise." },
  { id: 55, cat: "sahaba", diff: "medium", q: "Which companion is nicknamed 'the Sword of Allah'?", options: ["Hamzah", "Khalid ibn al-Walid", "Sa'd ibn Abi Waqqas", "Amr ibn al-As"], a: 1, why: "Sayfullah — Khalid ibn al-Walid, undefeated general." },
  { id: 56, cat: "sahaba", diff: "medium", q: "Which companion narrated the MOST hadith?", options: ["Anas ibn Malik", "Abu Hurayrah", "Ibn Umar", "A'ishah"], a: 1, why: "Abu Hurayrah — over 5,000 narrations." },
  { id: 57, cat: "sahaba", diff: "medium", q: "Who was the THIRD caliph?", options: ["Ali", "Uthman ibn Affan", "Umar", "Abu Bakr"], a: 1, why: "Uthman, called Dhun-Nurayn — possessor of two lights." },
  { id: 58, cat: "sahaba", diff: "medium", q: "Which caliph standardised the written copies of the Quran?", options: ["Abu Bakr", "Umar", "Uthman", "Ali"], a: 2, why: "Uthman sent unified mushafs to the major cities." },
  { id: 59, cat: "sahaba", diff: "medium", q: "Who was the first martyr in Islam?", options: ["Hamzah", "Sumayyah", "Yasir", "Bilal"], a: 1, why: "Sumayyah, mother of Ammar — killed for her faith." },
  { id: 60, cat: "sahaba", diff: "hard", q: "Which companion is called 'Tarjuman al-Quran' — interpreter of the Quran?", options: ["Abdullah ibn Abbas", "Abdullah ibn Mas'ud", "Ubayy ibn Ka'b", "Zayd ibn Thabit"], a: 0, why: "Ibn Abbas, the young scholar of the Ummah." },
  { id: 61, cat: "sahaba", diff: "hard", q: "Which companion was the Prophet's ﷺ main scribe of revelation and compiled the Quran?", options: ["Zayd ibn Thabit", "Mu'awiyah", "Abu Dharr", "Talhah"], a: 0, why: "Zayd ibn Thabit led the compilation under Abu Bakr." },
  { id: 62, cat: "sahaba", diff: "hard", q: "Which Persian companion suggested digging the trench?", options: ["Suhayb ar-Rumi", "Salman al-Farisi", "Ammar ibn Yasir", "Abu Musa"], a: 1, why: "Salman al-Farisi advised the trench at the Battle of Khandaq." },
  { id: 63, cat: "sahaba", diff: "hard", q: "Who was the FOURTH rightly-guided caliph?", options: ["Hasan", "Ali ibn Abi Talib", "Umar ibn Abdul Aziz", "Mu'awiyah"], a: 1, why: "Ali, then his son Hasan briefly led." },
  { id: 64, cat: "sahaba", diff: "medium", q: "Who was the uncle of the Prophet ﷺ martyred at Uhud?", options: ["Abbas", "Hamzah", "Abu Talib", "Zubayr"], a: 1, why: "Hamzah, 'Sayyid ash-Shuhada' — master of martyrs." },

  /* -------------------------- ISLAMIC HISTORY -------------------------- */
  { id: 65, cat: "history", diff: "easy", q: "The Islamic (Hijri) calendar begins from which event?", options: ["Birth of the Prophet ﷺ", "The Hijrah to Madinah", "First revelation", "Conquest of Makkah"], a: 1, why: "Year 1 AH = 622 CE, established under Caliph Umar." },
  { id: 66, cat: "history", diff: "easy", q: "In which year CE did the Hijrah take place?", options: ["570 CE", "610 CE", "622 CE", "632 CE"], a: 2, why: "622 CE — the migration to Madinah." },
  { id: 67, cat: "history", diff: "easy", q: "What was the FIRST major battle in Islam?", options: ["Uhud", "Badr", "Khandaq", "Hunayn"], a: 1, why: "Badr in 2 AH — a decisive victory for the Muslims." },
  { id: 68, cat: "history", diff: "easy", q: "In which year did the Prophet ﷺ pass away?", options: ["610 CE", "622 CE", "632 CE", "640 CE"], a: 2, why: "632 CE (11 AH) in Madinah." },
  { id: 69, cat: "history", diff: "medium", q: "Which battle is known as the Battle of the Trench?", options: ["Uhud", "Tabuk", "Khandaq", "Hunayn"], a: 2, why: "Khandaq / Al-Ahzab, 5 AH, when Madinah was defended by a ditch." },
  { id: 70, cat: "history", diff: "medium", q: "The treaty signed with the Quraysh in 6 AH was the Treaty of…", options: ["Hudaybiyyah", "Madina", "Ta'if", "Aqabah"], a: 0, why: "A ten-year truce that opened the way for the conquest of Makkah." },
  { id: 71, cat: "history", diff: "medium", q: "The conquest of Makkah happened in which year (AH)?", options: ["6 AH", "8 AH", "10 AH", "11 AH"], a: 1, why: "8 AH, peacefully, with general amnesty declared." },
  { id: 72, cat: "history", diff: "medium", q: "Al-Azhar, one of the oldest universities, is in which city?", options: ["Baghdad", "Cairo", "Fez", "Damascus"], a: 1, why: "Founded in Cairo in 970 CE." },
  { id: 73, cat: "history", diff: "medium", q: "The House of Wisdom (Bayt al-Hikmah) flourished in which city?", options: ["Cordoba", "Baghdad", "Bukhara", "Samarkand"], a: 1, why: "Baghdad, the Abbasid centre of translation and science." },
  { id: 74, cat: "history", diff: "medium", q: "Which city was the shining capital of Muslim Spain?", options: ["Granada", "Seville", "Cordoba", "Toledo"], a: 2, why: "Cordoba — its libraries held hundreds of thousands of books." },
  { id: 75, cat: "history", diff: "hard", q: "Which famous traveller from Tangier journeyed ~120,000 km?", options: ["Ibn Battuta", "Ibn Khaldun", "Al-Biruni", "Al-Idrisi"], a: 0, why: "Ibn Battuta, author of the Rihlah." },
  { id: 76, cat: "history", diff: "hard", q: "Who compiled the hadith collection called 'Al-Muwatta'?", options: ["Imam Malik", "Imam Bukhari", "Imam Ahmad", "Imam Nawawi"], a: 0, why: "Imam Malik ibn Anas of Madinah." },
  { id: 77, cat: "history", diff: "hard", q: "Which dynasty built the Dome of the Rock in Jerusalem?", options: ["Abbasids", "Umayyads", "Ottomans", "Seljuks"], a: 1, why: "Completed under the Umayyad caliph Abd al-Malik around 691 CE." },
  { id: 78, cat: "history", diff: "hard", q: "Which caliph is famously remembered as a rightly-guided reformer of the Umayyad line?", options: ["Mu'awiyah", "Umar ibn Abdul Aziz", "Yazid", "Marwan"], a: 1, why: "Umar ibn Abdul Aziz (r. 717–720) — often called the fifth rightly-guided caliph." },
  { id: 79, cat: "history", diff: "hard", q: "The world's oldest running university, Al-Qarawiyyin, was founded by a Muslim woman in which city?", options: ["Fez", "Kairouan", "Cairo", "Timbuktu"], a: 0, why: "Fatima al-Fihri founded it in Fez, Morocco, in 859 CE." },

  /* --------------------------- DUAS & HADITH --------------------------- */
  { id: 80, cat: "duas", diff: "easy", q: "What does 'Bismillah' mean?", options: ["Praise be to Allah", "In the name of Allah", "Allah is greatest", "If Allah wills"], a: 1, why: "Said before eating, travelling, working and beginning any good deed." },
  { id: 81, cat: "duas", diff: "easy", q: "What does 'Alhamdulillah' mean?", options: ["All praise and thanks belong to Allah", "Allah is greatest", "Glory be to Allah", "Allah knows best"], a: 0, why: "Said in gratitude in ease and hardship." },
  { id: 82, cat: "duas", diff: "easy", q: "'Insha'Allah' means…", options: ["Thanks be to Allah", "If Allah wills", "Allah forgive me", "Peace be upon you"], a: 1, why: "Mentioned in Surah Al-Kahf 18:23–24." },
  { id: 83, cat: "duas", diff: "easy", q: "'Allahu Akbar' means…", options: ["Allah is one", "Allah is the Greatest", "There is no god but Allah", "Allah is generous"], a: 1, why: "Takbir — 'Allah is the Greatest'." },
  { id: 84, cat: "duas", diff: "easy", q: "What is the Arabic word for supplication?", options: ["Salah", "Dua", "Dhikr", "Sawm"], a: 1, why: "Dua is worship, as the Prophet ﷺ said." },
  { id: 85, cat: "duas", diff: "easy", q: "What does 'As-salamu alaykum' mean?", options: ["Allah bless you", "Peace be upon you", "Mercy of Allah", "May you be guided"], a: 1, why: "The greeting of Paradise; reply: 'Wa alaykum as-salam'." },
  { id: 86, cat: "duas", diff: "medium", q: "'SubhanAllah' means…", options: ["Glory be to Allah", "Allah is sufficient", "I seek forgiveness", "Allah hears"], a: 0, why: "Tasbih — declaring Allah free of any imperfection." },
  { id: 87, cat: "duas", diff: "medium", q: "'Astaghfirullah' means…", options: ["Allah is greatest", "I seek Allah's forgiveness", "I trust in Allah", "All praise to Allah"], a: 1, why: "Istighfar — a daily practice of the Prophet ﷺ." },
  { id: 88, cat: "duas", diff: "medium", q: "Complete the hadith: 'Actions are judged by…'", options: ["their results", "their intentions", "their difficulty", "their rewards"], a: 1, why: "'…but by intentions' — agreed upon hadith of Bukhari and Muslim." },
  { id: 89, cat: "duas", diff: "medium", q: "The hadith 'Cleanliness is half of…' refers to:", options: ["patience", "faith (iman)", "worship", "knowledge"], a: 1, why: "Taharah is half of iman — reported by Muslim." },
  { id: 90, cat: "duas", diff: "medium", q: "Which hadith collection is considered the most authentic?", options: ["Sahih Muslim", "Sahih al-Bukhari", "Musnad Ahmad", "Sunan Abu Dawud"], a: 1, why: "Imam al-Bukhari's Sahih, after the Quran the most authentic book." },
  { id: 91, cat: "duas", diff: "medium", q: "'The best among you are those who…'", options: ["are wealthiest", "learn the Quran and teach it", "speak most", "fast the most"], a: 1, why: "Reported by Bukhari." },
  { id: 92, cat: "duas", diff: "hard", q: "What do you say when someone sneezes and says 'Alhamdulillah'?", options: ["Yarhamuk Allah", "BarakAllahu feek", "Insha'Allah", "SubhanAllah"], a: 0, why: "'May Allah have mercy on you'; they reply 'Yahdikumullah'." },
  { id: 93, cat: "duas", diff: "hard", q: "The dua 'Rabbi zidni ilma' means…", options: ["O my Lord, increase me in knowledge", "O my Lord, forgive me", "O my Lord, grant me patience", "O my Lord, guide me"], a: 0, why: "From Surah Ta-Ha 20:114." },
  { id: 94, cat: "duas", diff: "hard", q: "The dua for ENTERING the masjid is…", options: ["Allahumma iftah li abwaba rahmatik", "Subhana rabbiyal a'la", "Allahumma antas-salam wa minkas-salam", "Rabbi zidni ilma"], a: 0, why: "'O Allah, open for me the doors of Your mercy.' — Muslim." },
  { id: 95, cat: "duas", diff: "hard", q: "What does the phrase after a calamity, 'Inna lillahi wa inna ilayhi raji'un', mean?", options: ["We belong to Allah and to Him we return", "Allah is the best planner", "Patience is victory", "Allah suffices me"], a: 0, why: "Said at loss or grief — Quran 2:156." },

  /* --------------------------- RAMADAN & EID --------------------------- */
  { id: 96, cat: "ramadan", diff: "easy", q: "What is the pre-dawn meal called?", options: ["Iftar", "Suhoor", "Sahur and Suhoor", "Futoor"], a: 1, why: "Suhoor — blessed, eaten before Fajr." },
  { id: 97, cat: "ramadan", diff: "easy", q: "What is the meal that breaks the fast at sunset called?", options: ["Suhoor", "Iftar", "Eid feast", "Walimah"], a: 1, why: "Iftar, at Maghrib." },
  { id: 98, cat: "ramadan", diff: "easy", q: "How many Eids are there in the Islamic year?", options: ["1", "2", "3", "4"], a: 1, why: "Eid al-Fitr and Eid al-Adha." },
  { id: 99, cat: "ramadan", diff: "easy", q: "The Eid at the end of Ramadan is called…", options: ["Eid al-Adha", "Eid al-Fitr", "Eid al-Ghadir", "Yawm Arafah"], a: 1, why: "The festival of breaking the fast." },
  { id: 100, cat: "ramadan", diff: "easy", q: "Which festival marks the completion of Hajj?", options: ["Eid al-Fitr", "Eid al-Adha", "Mawlid", "Isra wal Mi'raj"], a: 1, why: "Eid al-Adha — the festival of sacrifice." },
  { id: 101, cat: "ramadan", diff: "medium", q: "Which night of Ramadan is 'better than a thousand months'?", options: ["The 15th", "Laylat al-Qadr", "The first night", "Yawm al-Jumu'ah"], a: 1, why: "Laylat al-Qadr, the Night of Decree — seek it in the odd last ten nights." },
  { id: 102, cat: "ramadan", diff: "medium", q: "How long can Ramadan last?", options: ["Exactly 30 days", "29 or 30 days", "28 days only", "Any number of days"], a: 1, why: "A lunar month — 29 or 30 days, set by moon sighting." },
  { id: 103, cat: "ramadan", diff: "medium", q: "In which surah is fasting prescribed?", options: ["Al-Baqarah", "An-Nisa", "Al-Ma'idah", "Al-Muzzammil"], a: 0, why: "'O you who believe, fasting is prescribed for you…' — 2:183." },
  { id: 104, cat: "ramadan", diff: "medium", q: "In which cave was the first revelation received during Ramadan?", options: ["Thawr", "Hira", "Sawr", "Uhud"], a: 1, why: "Cave of Hira on Jabal an-Nur." },
  { id: 105, cat: "ramadan", diff: "medium", q: "The special night prayer of Ramadan is called…", options: ["Witr", "Taraweeh", "Duha", "Tahajjud"], a: 1, why: "Taraweeh / Qiyam al-Layl, prayed after Isha." },
  { id: 106, cat: "ramadan", diff: "hard", q: "Seclusion in the masjid during the last ten nights is called…", options: ["I'tikaf", "Ihsan", "Ijtihad", "Istighfar"], a: 0, why: "I'tikaf — devotion and reflection in the mosque." },
  { id: 107, cat: "ramadan", diff: "hard", q: "What is the Arabic term for the exemption-allowing one not to fast while travelling?", options: ["Rukhsah", "Fard", "Sunnah", "Makruh"], a: 0, why: "Rukhsah — a lawful concession; the fast is made up later." },
  { id: 108, cat: "ramadan", diff: "hard", q: "What is the fidyah paid by one permanently unable to fast?", options: ["Feeding a poor person for each day", "Extra salah per day", "Gold equal to Zakat", "A sacrifice animal"], a: 0, why: "Feeding a needy person for every missed day." },
  { id: 109, cat: "ramadan", diff: "hard", q: "The crescent sighting that ends Ramadan is sought after…", options: ["Fajr", "Maghrib on the 29th day", "Isha", "Zuhr"], a: 1, why: "Moon sighting is done at sunset on the 29th of Sha'ban or Ramadan." },

  /* ------------------------ BELIEFS & MANNERS ------------------------ */
  { id: 110, cat: "manners", diff: "easy", q: "What does the word 'Islam' mean?", options: ["Peace through submission to Allah", "Faith only", "The book", "The law"], a: 0, why: "From the root S-L-M: submission to Allah, which brings peace." },
  { id: 111, cat: "manners", diff: "easy", q: "How many articles of faith (arkan al-iman) are there?", options: ["4", "5", "6", "7"], a: 2, why: "Allah, angels, books, messengers, the Last Day, and divine decree." },
  { id: 112, cat: "manners", diff: "easy", q: "What is Tawhid?", options: ["Fasting", "The Oneness of Allah", "Charity", "Pilgrimage"], a: 1, why: "The core belief: Allah is One, with no partner." },
  { id: 113, cat: "manners", diff: "easy", q: "What is the opposite of halal?", options: ["Makruh", "Haram", "Mubah", "Mustahab"], a: 1, why: "Haram — forbidden by Allah." },
  { id: 114, cat: "manners", diff: "easy", q: "'Sunnah' refers to…", options: ["The way of the Prophet ﷺ", "A type of charity", "The Quran itself", "The Hijri calendar"], a: 0, why: "His words, actions and approvals." },
  { id: 115, cat: "manners", diff: "medium", q: "How many prophets are mentioned BY NAME in the Quran?", options: ["18", "25", "30", "40"], a: 1, why: "Twenty-five, from Adam to Muhammad ﷺ." },
  { id: 116, cat: "manners", diff: "medium", q: "Which is considered the greatest sin in Islam?", options: ["Murder", "Shirk", "Lying", "Missing prayer"], a: 1, why: "Shirk — associating partners with Allah." },
  { id: 117, cat: "manners", diff: "medium", q: "Voluntary charity beyond Zakat is called…", options: ["Sadaqah", "Fidyah", "Riba", "Kaffarah"], a: 0, why: "Sadaqah — even a smile counts." },
  { id: 118, cat: "manners", diff: "medium", q: "Which angel will blow the trumpet on the Last Day?", options: ["Jibril", "Mikail", "Israfil", "Malik"], a: 2, why: "Israfil, awaiting the command." },
  { id: 119, cat: "manners", diff: "medium", q: "Ihsan, the highest level of faith, means…", options: ["To worship Allah as though you see Him", "To fast every day", "To memorise the Quran", "To give all wealth"], a: 0, why: "From the hadith of Jibril: '…and though you do not see Him, He sees you.'" },
  { id: 120, cat: "manners", diff: "hard", q: "The Islamic term for backbiting is…", options: ["Gheebah", "Riya", "Nifaq", "Hasad"], a: 0, why: "Mentioning a person's faults in their absence — likened to eating their flesh." },
  { id: 121, cat: "manners", diff: "hard", q: "Doing good deeds to be seen by people is called…", options: ["Riya", "Sabr", "Tawakkul", "Zuhd"], a: 0, why: "Riya — hidden shirk, warned against in the Quran." },
  { id: 122, cat: "manners", diff: "hard", q: "'Sabr' refers to…", options: ["Trust in Allah", "Patience and perseverance", "Gratitude", "Remembrance of Allah"], a: 1, why: "Patience at the first moment of a hardship." },
  { id: 123, cat: "manners", diff: "hard", q: "'Tawakkul' means…", options: ["Trust and reliance on Allah", "Fear of Allah", "Love of the Prophet ﷺ", "Lawful earnings"], a: 0, why: "Tie your camel and trust in Allah." },
  { id: 124, cat: "manners", diff: "medium", q: "Who has the right to the greeting 'As-salamu alaykum' first?", options: ["The younger person", "The one arriving / riding", "The elder only", "The scholar only"], a: 1, why: "The one entering or arriving greets first; a younger greets an elder." },
];

export function byId(id: number) {
  return QUESTION_BANK.find((q) => q.id === id);
}
