/* ==========================================================
   EDIT THIS FILE to change your books and bio. No other file needs touching.

   cover      : front cover image in assets/covers/ (portrait JPG or PNG)
   spine      : spine background colour; spineText: title colour; accent: thin lines
   spineTitle : shorter title printed on the spine
   featured   : true puts the book in the middle group of the shelf (the others flank it)
   links      : one button per shop. url: null shows a greyed "coming soon" tag.
                Add a link later: {label:"Buy on Amazon", url:"https://..."}
   ========================================================== */

window.AUTHOR = {
  name: "Sudheer Kumar Cheruku",
  short: "Sudheer Cheruku",
  photo: "assets/author.jpg",
  role: "Creative Designer | High Court Advocate | Author & Publisher",
  about: [
    "I am Sudheer Kumar Cheruku, a Creative Designer, High Court Advocate, Author and Publisher from Warangal, Telangana, India. I write in both English and Telugu, and my interests extend across creativity, law, literature, history and Indian heritage.",
    "My journey brings together three different worlds: the creativity of design, the reasoning of law and the imagination of writing. Each has shaped the way I observe people, understand ideas and look at the world around me.",
    "As an author, I enjoy exploring different genres, including psychological thrillers, suspense, romance, philosophy, historical writing, social commentary, Telugu fiction and children's literature. I am particularly interested in human psychology, relationships, society, identity and the questions that make us think beyond everyday life. I don't want to restrict myself to one genre because every subject has a different story to tell and a different perspective to offer.",
    "One of my deepest interests is Hindu Dharma and Sanatana culture. I am passionate about exploring India's ancient roots, traditions and civilisational history. I take a particular interest in researching Indian temples, their architecture, sculptures, inscriptions, engineering, archaeological evidence and the historical accounts associated with them. I enjoy understanding how these sacred places were conceived and constructed, the knowledge behind their remarkable designs, and the people, dynasties and traditions connected with them.",
    "My approach to history is driven by curiosity and research. I believe our past deserves to be explored through historical records, inscriptions, archaeological discoveries, architectural evidence and credible scholarship. There is so much to discover about India's heritage, and I want to understand it beyond familiar narratives and pass that knowledge on to future generations.",
    "My curiosity and love for learning have deep roots in my family. My father, a teacher, instilled in me discipline, commitment and the importance of continuous learning. My mother has inspired much of my interest in temple architecture and heritage. Whenever she visits a temple or notices an interesting architectural detail, she photographs it and shares it with me. Those photographs often lead to conversations, questions and further research. My two sisters have always encouraged and supported my writing and publishing journey.",
    "I consider myself a lifelong learner who enjoys observing, questioning, researching and discovering. I believe that no subject should be approached with a closed mind and that knowledge becomes meaningful when we are willing to examine ideas, understand different perspectives and continue learning.",
    "Through my books, I hope to offer readers more than stories or information. I want to create experiences that encourage thought, curiosity, imagination and a deeper understanding of life, people, society and our heritage.",
    "I am still exploring, still learning and still writing. Every new idea opens another door, every book begins another journey, and every unanswered question gives me a reason to keep going.",
    "I believe creativity gives ideas a form, knowledge gives them meaning, and writing gives them a life beyond the moment."
],
  whatsapp: {
    number: "919849378153",
    message: "Hello Sudheer, I would like to buy your book \"{title}\". Please share the details."
  },
  /* Contact form: enquiries are emailed here (via FormSubmit.co, no server needed) */
  contactEmail: "authorsudheer@gmail.com",
  portfolio: "https://www.behance.net/sudheerche0afd",
  social: [
    { label: "Instagram", url: "https://www.instagram.com/sudheer9888/" },
    { label: "Facebook", url: "https://www.facebook.com/sudheer.kumar.9237" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sudheer-cheruku-60177817/" },
    { label: "Substack", url: "https://substack.com/@authorsudheer" },
    { label: "Behance", url: "https://www.behance.net/sudheerche0afd" }
  ],
  signature: "Sudheer Kumar Cheruku",
  /* plain decorative spines on each side of your books. 0 = only your books */
  fillerSpines: 0
};

window.BOOKS = [
  {
    "id": "the-body-becomes-ash",
    "featured": true,
    "title": "The Body Becomes Ash",
    "spineTitle": "The Body Becomes Ash",
    "genre": "Philosophy / Spirituality",
    "cover": "assets/covers/the-body-becomes-ash.jpg",
    "spine": "#154263",
    "spineText": "#f3e4bd",
    "accent": "#e8b04a",
    "quote": "The body dies. The ash returns to the river. The question does not.",
    "blurb": "A philosophical exploration of life, death, existence, and what remains beyond the physical body.",
    "links": [
      {
        "label": "Buy on Amazon",
        "url": "https://amzn.in/d/0aMMfd4u"
      }
    ]
  },
  {
    "id": "the-uncopied-mind",
    "featured": true,
    "title": "The Uncopied Mind",
    "spineTitle": "The Uncopied Mind",
    "genre": "Psychology / Creativity / AI",
    "cover": "assets/covers/the-uncopied-mind.jpg",
    "spine": "#0b1722",
    "spineText": "#f6efe0",
    "accent": "#f0a81c",
    "quote": "The Psychology of Originality and Human-Humanoid Creativity in the Age of AI",
    "blurb": "An exploration of originality, psychology, creativity, and what makes human thinking unique in the age of artificial intelligence.",
    "links": [
      {
        "label": "Buy on Amazon",
        "url": "https://amzn.in/d/0iBcDhFm"
      }
    ]
  },
  {
    "id": "the-uncopied-mind-volume-ii",
    "featured": true,
    "title": "The Uncopied Mind: Volume II",
    "spineTitle": "Uncopied Mind II",
    "genre": "Consciousness / Creativity / AI",
    "cover": "assets/covers/the-uncopied-mind-ii.jpg",
    "spine": "#0c1230",
    "spineText": "#f6efe0",
    "accent": "#f0a81c",
    "quote": "Beyond Originality: The Evolution of Human Intelligence, Consciousness and Creativity in the Age of AI",
    "blurb": "A deeper exploration of human intelligence, consciousness, and creativity in an increasingly AI-driven world.",
    "links": [
      {
        "label": "Buy on Amazon",
        "url": "https://amzn.in/d/00PR8twY"
      }
    ]
  },
  {
    "id": "the-case-without-a-victim",
    "featured": true,
    "title": "The Case Without a Victim",
    "spineTitle": "The Case Without a Victim",
    "genre": "Psychological thriller",
    "cover": "assets/covers/the-case-without-a-victim.jpg",
    "spine": "#0d121d",
    "spineText": "#ffffff",
    "accent": "#d61f26",
    "quote": "Some minds never really let go.",
    "blurb": "A psychological thriller exploring hidden truths, fractured memories, mysteries, and unanswered questions.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "the-person-who-remembers-me",
    "title": "The Person Who Remembers Me",
    "spineTitle": "The Person Who Remembers Me",
    "genre": "Psychological thriller",
    "cover": "assets/covers/the-person-who-remembers-me.jpg",
    "spine": "#0f1427",
    "spineText": "#f6efe6",
    "accent": "#d61f26",
    "quote": "You cannot remember a life you never lived.",
    "blurb": "When a long-buried secret resurfaces, a family's peace is shattered, drawing them into a web of lies, betrayal and dark truths. As the past and present collide, they must confront not just the mystery around them, but the shadows within their own lives.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "the-person-in-no-record",
    "title": "The Person in No Record",
    "spineTitle": "The Person in No Record",
    "genre": "Psychological mystery",
    "cover": "assets/covers/the-person-in-no-record.jpg",
    "spine": "#1a1a1a",
    "spineText": "#ffffff",
    "accent": "#d61f26",
    "quote": "Every record is genuine. Together, they erase a person.",
    "blurb": "Three days after a funeral in Hyderabad, a widow asks for Chinna, her youngest son. The records list only two children, no photograph can be found, and the third bedroom was always a storeroom. A family remembers a son nobody can prove existed.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "save-the-date-1-9-86",
    "title": "Save the Date 1/9/86",
    "spineTitle": "Save the Date 1/9/86",
    "genre": "Mystery / Suspense",
    "cover": "assets/covers/save-the-date-1-9-86.jpg",
    "spine": "#0a1414",
    "spineText": "#f3e3b0",
    "accent": "#e0a93a",
    "quote": "Some invitations are not meant to be accepted. Some truths cannot be drowned.",
    "blurb": "A wedding card was printed before the bride could say yes. A murder was blamed on the wrong man. And a name disappeared from every family photograph. Forty years later, Harini finds a date that was never meant to survive, and follows its secrets down the Godavari.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "she-loves-me-she-kills-me",
    "title": "She Loves Me. She Kills Me.",
    "spineTitle": "She Loves Me. She Kills Me.",
    "genre": "Dark romantic thriller",
    "cover": "assets/covers/she-loves-me-she-kills-me.jpg",
    "spine": "#5a0a0a",
    "spineText": "#f6dede",
    "accent": "#e5b3b3",
    "quote": "Some loves make you feel alive. This one may leave you dead.",
    "blurb": "She was passion, comfort and everything he ever wanted. But behind her tenderness was a mind that could love intensely and destroy completely. As affection turns to control and intimacy to manipulation, he begins to question the woman he thought he knew.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "the-last-message-from-her",
    "title": "The Last Message from Her",
    "spineTitle": "The Last Message from Her",
    "genre": "Romantic suspense",
    "cover": "assets/covers/the-last-message-from-her.jpg",
    "spine": "#061017",
    "spineText": "#f3e6c8",
    "accent": "#e11d2e",
    "quote": "A love that refused to end... a secret that could destroy it.",
    "blurb": "When Arjun receives a message from Meera, the woman he once loved and lost without a goodbye, his world stops. The more he follows the trail of her last message, the more he uncovers a web of hidden identities, old betrayals and a dangerous truth that was never meant to surface.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "beyond-the-tank-bund",
    "title": "Beyond the Tank Bund",
    "spineTitle": "Beyond the Tank Bund",
    "genre": "Novel / Mystery",
    "cover": "assets/covers/beyond-the-tank-bund.jpg",
    "spine": "#0b0b0b",
    "spineText": "#ffffff",
    "accent": "#d61f26",
    "quote": "Some secrets should remain hidden... beyond the tank bund.",
    "blurb": "In a quiet village in Andhra Pradesh, an old reservoir holds a dark secret. A documentary filmmaker returns to his ancestral village and finds an old photo, a forgotten diary and a chilling truth: thirteen people disappeared near the tank bund in 1989.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "the-stepwell-does-not-sleep",
    "title": "The Stepwell Does Not Sleep",
    "spineTitle": "The Stepwell Does Not Sleep",
    "genre": "Folk horror",
    "cover": "assets/covers/the-stepwell-does-not-sleep.jpg",
    "spine": "#0a0606",
    "spineText": "#f4d98a",
    "accent": "#c9a24a",
    "quote": "It was buried to keep a secret. It has been calling ever since.",
    "blurb": "When engineers and heritage specialists begin reopening a buried Kakatiya-era stepwell near Warangal, they expect archaeology, not a disturbance. A folk horror novel from the world of Beyond the Tank Bund, blending history, legend and psychological dread.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "nalo-evaro-unnaru",
    "title": "Nalo Evaro Unnaru",
    "spineTitle": "Nalo Evaro Unnaru",
    "genre": "Telugu psychological thriller",
    "cover": "assets/covers/nalo-evaro-unnaru.jpg",
    "spine": "#191d21",
    "spineText": "#ffffff",
    "accent": "#d92222",
    "quote": "Because the person inside him is not a stranger. It's his forgotten self.",
    "blurb": "Someone Is Inside Me. Hyderabad sound designer Surya begins to hear a voice that isn't his, a memory of a past he never lived. With the help of a journalist he unravels a chilling mystery that leads to an abandoned home, a hidden past and a second identity.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "naa-kathalo-nenu-lenu",
    "title": "Naa Kathalo Nenu Lenu",
    "spineTitle": "Naa Kathalo Nenu Lenu",
    "genre": "Telugu novel / Psychological thriller",
    "cover": "assets/covers/naa-kathalo-nenu-lenu.jpg",
    "spine": "#1a1a1a",
    "spineText": "#ffffff",
    "accent": "#d61f26",
    "quote": "",
    "blurb": "A Telugu novel. A software engineer in Hyderabad is about to board his first flight when a single word at the passport office stops his world: another record, in Nalgonda, lists his mother under a different name. Behind two lines of handwriting lie two girls, one dark night and a decision nobody spoke of for years.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "nenu-naa-katha",
    "title": "Nenu... Naa Katha..!",
    "spineTitle": "Nenu Naa Katha",
    "genre": "Telugu / Family story",
    "cover": "assets/covers/nenu-naa-katha.jpg",
    "spine": "#f2e8cf",
    "spineText": "#1f3a7a",
    "accent": "#c9a24a",
    "quote": "This is not one person's story. This is every family's story.",
    "blurb": "A mother's dal at dawn. A father who cycled seventy kilometres a day. A sister who taught through the night. The story of a boy finding his way, told by an author who published it himself.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "oorantha-telisina-abaddam",
    "title": "Oorantha Telisina Abaddam",
    "spineTitle": "Oorantha Telisina Abaddam",
    "genre": "Telugu novel",
    "cover": "assets/covers/oorantha-telisina-abaddam.jpg",
    "spine": "#20151f",
    "spineText": "#f4e8d0",
    "accent": "#e4573d",
    "quote": "The lie travelled the whole village in a day. The truth took twenty years to come home.",
    "blurb": "A Telugu novel, the author's second. Twenty years ago, a rumour about a fourteen-year-old girl in a village spread overnight, and everyone believed it. Years later, a page from a torn register and a single cassette begin to tell a different story.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "your-life-your-answers",
    "title": "Your Life. Your Answers.",
    "spineTitle": "Your Life. Your Answers.",
    "genre": "Self-reflection",
    "cover": "assets/covers/your-life-your-answers.jpg",
    "spine": "#02161b",
    "spineText": "#ffffff",
    "accent": "#d61f26",
    "quote": "Not a book of ready-made answers, but a space to pause, reflect and find your own.",
    "blurb": "A year-long journey of 365 thought-provoking questions that explore the most important parts of your life, from happiness, work, money and relationships to purpose, fear and self-discovery.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "you-are-the-problem-sometimes",
    "title": "You Are the Problem Sometimes",
    "spineTitle": "You Are the Problem",
    "genre": "Self-help / Non-fiction",
    "cover": "assets/covers/you-are-the-problem-sometimes.jpg",
    "spine": "#fbf8f1",
    "spineText": "#141414",
    "accent": "#e8531b",
    "quote": "Sometimes you are the problem. Always, you can be the answer.",
    "blurb": "Twenty-five truths most people spend a lifetime avoiding, told through real stories from Visakhapatnam to Warangal, with wisdom from Socrates and Marcus Aurelius beside Vivekananda, Kalam and Vemana. Read one chapter, take one 24-hour challenge.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "read-this-and-think",
    "title": "Read This. Then Think.",
    "spineTitle": "Read This. Then Think.",
    "genre": "Self-help / Non-fiction",
    "cover": "assets/covers/read-this-and-think.jpg",
    "spine": "#d8ccb6",
    "spineText": "#3b3328",
    "accent": "#3b3328",
    "quote": "Nobody is coming to make your life make sense. That is your job.",
    "blurb": "One thousand brutally honest thoughts about money, comfort, being busy and living your own life, alongside the voices of Seneca, Thiruvalluvar, Kabir, Tagore and Vivekananda.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "the-cost-of-being-normal",
    "title": "The Cost of Being Normal",
    "spineTitle": "The Cost of Being Normal",
    "genre": "Self-help / Society",
    "cover": "assets/covers/the-cost-of-being-normal.jpg",
    "spine": "#9b1a01",
    "spineText": "#ffffff",
    "accent": "#ffd21f",
    "quote": "Are you living your life, or just a 'normal' version of it?",
    "blurb": "How Society Teaches Us to Lose Ourselves. A thought-provoking look at the invisible price we pay for approval, conformity and social acceptance, with insights and practical questions to help you choose a path that feels truly your own.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "the-human-edge",
    "title": "The Human Edge",
    "spineTitle": "The Human Edge",
    "genre": "Careers / AI / Non-fiction",
    "cover": "assets/covers/the-human-edge.jpg",
    "spine": "#0b0b0b",
    "spineText": "#ffffff",
    "accent": "#f2661c",
    "quote": "The robots are not taking your chai break.",
    "blurb": "A layoffs-and-AI reality check for India and the world, with real numbers and honest charts. Which jobs are exposed and which are safer, and a practical playbook for building a career on judgement, taste and trust.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "hmm-why",
    "title": "Hmm... Why?",
    "spineTitle": "Hmm... Why?",
    "genre": "Children's / Illustrated",
    "cover": "assets/covers/hmm-why.jpg",
    "spine": "#fdf8f0",
    "spineText": "#1b2a55",
    "accent": "#e5412d",
    "quote": "A fun journey through kids' biggest questions.",
    "blurb": "Turns the everyday questions kids ask into fun, simple and illustrated answers, from the sky above to the oceans below, animals and plants to space and the human body. Perfect for curious minds aged 6 to 12.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "the-selective-secularism-of-india",
    "title": "The Selective Secularism of India",
    "spineTitle": "Selective Secularism",
    "genre": "Politics / Religion / Society",
    "cover": "assets/covers/selective-secularism-of-india.jpg",
    "spine": "#0e1a35",
    "spineText": "#ffffff",
    "accent": "#f2b61d",
    "quote": "Religion, Politics, Power and the Question of Hindu Rights",
    "blurb": "A fact-driven, investigative examination of how religious institutions, communities and cultural traditions are treated in modern India. It questions double standards, explores legal frameworks and presents real cases from across the country, with a special focus on Telangana and Tamil Nadu.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "the-selective-secularism-of-india-volume-2",
    "title": "The Selective Secularism of India: Volume 2",
    "spineTitle": "Selective Secularism II",
    "genre": "Politics / Religion / Society",
    "cover": "assets/covers/the-selective-secularism-of-india-vol-2.jpg",
    "spine": "#0a1530",
    "spineText": "#ffffff",
    "accent": "#f6c21c",
    "quote": "Rights, Religion and Reality",
    "blurb": "A hard-hitting, evidence-based volume examining the real functioning of secularism across India's institutions, policies and political landscape, from temple control and religious properties to conversions, minority welfare and electoral politics.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "the-silent-stones",
    "title": "The Silent Stones",
    "spineTitle": "The Silent Stones",
    "genre": "History / Indian heritage",
    "cover": "assets/covers/silent-stones.jpg",
    "spine": "#120d0a",
    "spineText": "#f6d98a",
    "accent": "#e39b2a",
    "quote": "Temples are not just places of worship. They are the soul of a civilisation.",
    "blurb": "The Destruction, Resistance and Restoration of Hindu Temples in India. A journey through India's history of destroyed and looted temples, the courage of those who resisted, and the remarkable restoration of our heritage, from Somnath to Kashi and from Vijayanagara to Travancore.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  },
  {
    "id": "sanatani-the-hindu-warrior",
    "title": "Sanatani: The Hindu Warrior",
    "spineTitle": "Sanatani",
    "genre": "Dharma / Civilisation",
    "cover": "assets/covers/sanatani-the-hindu-warrior.jpg",
    "spine": "#120f0d",
    "spineText": "#f5ede0",
    "accent": "#f08a1d",
    "quote": "Are you just a follower, or a Sanatani Warrior?",
    "blurb": "A Civilisation, Its Defenders, Its Wisdom and Your Role Today. A bold call to unite, understand and live the Sanatani way: know your Dharma, remember your heroes, rise above divisions, protect your heritage and build a stronger future.",
    "links": [
      {
        "label": "Link coming soon",
        "url": null
      }
    ]
  }
];
