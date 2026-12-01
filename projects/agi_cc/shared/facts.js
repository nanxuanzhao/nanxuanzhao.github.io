/* Words for the clay world. Edit the text between the double quotes; keep the keys (the words before the colons).
   Rules that keep this file valid:
   - every piece of text sits in "double quotes"; an apostrophe inside is typed as ’ or ' and needs nothing special;
   - if you need a double quote inside a text, use the curly ones “ ” (or write \" );
   - every item in a list ends with a comma, including the last one;
   - plain text only (no HTML). Short is better.
   Save and reload the page to see it. */
window.FACTS = {
  /* The neighbours. `name` is on their label; `hello` is said the first time you talk; `facts` are told one per visit,
     in order, then round again. */
  residents: {
    owl: {
      island: "see", name: "The observatory owl",
      hello: "Hi! I’m learning to look at the world in a new way.",
      facts: [
        "Why does the world look the way it does to me?",
        "What makes this thing what it is? What makes it different from something else?",
        "Think you’d notice if I added three little strokes to the picture?",
        "Is speed relative, or is there such a thing as absolute speed?",
        "What do we really mean when we say two things are similar?",
      ],
    },
    cat: {
      island: "design", name: "The studio cat",
      hello: "Hey, I’m trying to figure out how to put together tomorrow’s slides.",
      facts: [
        "Did you know every design has a personality of its own?",
        "Cherry got the idea for one of these papers while “磕CP”. Can you guess which one?",
        "One of these papers took two whole years to get published. 😭",
        "Shhh, I’m trying to figure out what to cut from my rebuttal.",
      ],
    },
    duck: {
      island: "pixels", name: "The pixel duck",
      hello: "Aloha! I can use these tools to edit my photos. Isn’t that cool?",
      facts: [
        "You can tell Photoshop was built for pros. That learning curve is steep!",
        "I had no idea how many steps it takes to get from a camera shot to the finished photo.",
        "Do you like pixel art? I know I love Minecraft.",
        "No using my tools to fudge the results in your paper! Stick to what the data actually shows.",
      ],
    },
    ducks: {
      island: "motion", name: "The river ducks",
      hello: "What’s up? I’m learning how to be a director!",
      facts: [
        "Shhh, I’m studying.",
      ],
    },
    snail: {
      island: "vectors", name: "The bezier snail",
      hello: "Hello, look at these curves, so clean and beautiful!",
      facts: [
        "I know, I know, I’m so good at this!",
        "It’s so satisfying to see the lines and shapes come together. What do you think?",
        "I love how vector graphics can be scaled without losing quality.",
      ],
    },
    goat: {
      island: "space", name: "The mountain goat",
      hello: "Hi, I can climb mountains! You know? The 3D world is so cool!",
      facts: [
        "Winter looks different here!",
        "I like 3D printing too :)",
        "Do you know how many kinds of coordinate systems there are?",
      ],
    },
    gull: {
      island: "hub", name: "The harbour gull",
      hello: "Welcome, visitor, to our land!",
      facts: [
        "There’s also an undersea tunnel!",
        "Do you know you can ski here?",
        "Cherry must have ADHD! Check out her work! :P",
      ],
    },
  },

  /* Notes in the bottles (found on the shore or on a fishing line), handed out in order.
     text: the note.   by: who said it (optional; shown as a signature).   en: an English version shown under it (optional). */
  bottles: [
    {
      text: "Cherry’s favorite subject is math. She even worked on a math worksheet in English class once.",
    },
    {
      text: "When Cherry runs out of ideas, she likes to wander around a mall. Her favorite stop is always Eslite Bookstore.",
    },
    {
      text: "Cherry got into graphic design after somehow winning a provincial award for a slide deck she made. She’s still not quite sure how that happened.",
    },
    {
      text: "Cherry started out working on AI for graphic design, so she used to put extra care into every presentation she gave.",
    },
    {
      text: "Cherry loves taking photos because she gets to hold on to a moment just as it was.",
    },
    {
      text: "As of the end of 2026, there are only two continents Cherry hasn’t visited. Can you guess which two?",
    },
    {
      text: "Cherry has visited at least 25 countries and regions so far. She hopes to keep exploring and build her own mental model of the world.",
    },
    {
      text: "Cherry finds the Bay Area pretty boring, but it’s full of people who light up when they talk about what they love. And they all love different things.",
    },
    { by: "Cherry’s “void.pdf”", text: "My cat loves everyone equally. I hope AGI does too." },
    {
      by: "Cherry’s “void.pdf”",
      text: "What makes the world beautiful is its diversity. Everything helps something else thrive, and everything keeps something else in check.",
    },
    {
      by: "A friend of Cherry’s",
      text: "因为AI能力的提升，很多东西都变得不是那么有意义和价值，所以可能要想想自己的价值是啥",
      en: "As AI gets better, a lot of things don’t feel as meaningful or valuable as they used to. Maybe it’s time to ask what value I bring.",
    },
    {
      by: "A friend of Cherry’s",
      text: "如果感到迷茫，就去规律自己的作息，去运动，去用纸笔写下自己曾经的成就，每一刻的感受",
      en: "When you feel lost, get into a regular sleep routine and get some exercise. Pick up a pen and write down what you’ve accomplished and how you’re feeling, moment to moment.",
    },
    {
      by: "A friend of Cherry’s",
      text: "感觉现在的research也没有以前的有趣了",
      en: "Research just doesn’t feel as interesting as it used to.",
    },
    {
      by: "A friend of Cherry’s",
      text: "年轻真好，像我这个年龄，很少考虑喜欢做什么，更多的是能做什么，适合做什么，应该做什么才可以survive",
      en: "It’s nice to be young. At my age, I rarely ask myself what I’d love to do. I’m usually asking what I can do, what I’m suited to, and what I need to do to get by.",
    },
    {
      by: "A friend of Cherry’s",
      text: "如果AI把所有人都取代了，那是不是大家可以不用上班然后一起思考哲学和文学了，迎来21世纪的文艺复兴？",
      en: "If AI takes over everyone’s job, can we all stop going to work and spend our days talking philosophy and literature together? Maybe we’d get a 21st-century Renaissance.",
    },
    {
      by: "A friend of Cherry’s",
      text: "老实说我最喜欢的paper writing部分就是做图，即使有人和我说做到90分和70分也没有什么本质区别，但是我好像就是喜欢做这样一些没有什么实际用处但是自己看了愉悦的事情",
      en: "Honestly, my favorite part of writing a paper is making the figures. Someone once told me a figure that’s a 90 out of 100 does pretty much the same job as a 70. I guess I just like putting in that extra time, even if it’s only because the result makes me happy every time I look at it.",
    },
    {
      by: "A friend of Cherry’s",
      text: "技术怎么办，都是服务于人的，人和人之间那些真实的理解，陪伴，共鸣还是很重要，这种东西AGI很难做到感同身受的创造",
      en: "However technology develops, it’s there to serve people. It still matters to have someone who gets you, keeps you company, or feels what you feel. I think AGI would have a hard time creating something out of that kind of shared feeling.",
    },
    {
      by: "A friend of Cherry’s",
      text: "如果一下就知道了结局，那也太无聊了",
      en: "If you knew the ending right away, where’s the fun in that?",
    },
    {
      by: "A friend of Cherry’s",
      text: "AI是这个时代的浪潮，浪中心的人自然想要冲上来。人是渺小的，世界也不只有冲浪是有趣的。",
      en: "AI is the wave of our time. When you’re right in the middle of it, of course you want to ride it. We’re all small in the grand scheme of things, though, and there’s more to enjoy in this world than surfing.",
    },
    { by: "A friend of Cherry’s", text: "嵐のように毎日が燃えていた　息が切れるまで走って" },
  ],

  /* Things that come up on the fishing line, just for fun (only bottles carry a note). The name is what the catch is called. */
  catches: {
    koi: "Clay koi",
    minnow: "Minnow",
    puffer: "Pufferfish",
    pixelfish: "Pixel fish",
    vectorfish: "Vector fish",
    starfish: "Starfish",
    goldfish: "Golden fish",
    boot: "An old boot",
    can: "A tin can",
    twig: "A twig",
    weed: "A tangle of seaweed",
  },

  /* The board in the middle of the plaza. Each reply: text, by (who said it), and optionally
     en (an English version shown under it), time (when), and for words said in public by a named person:
     kind: "public", via (where it was reported) and src (the link, kept here as the record; not shown). */
  board: {
    question: "How do you feel about AGI?",
    intro: "Pinned here by people who passed through, next to a few things said in public. Read them, then add yours.",
    replies: [
      {
        by: "Cherry",
        text: "I feel genuinely excited about AGI.",
        time: "June 2026",
      },
      {
        by: "Anonymous",
        text: "让子弹飞一会儿",
        en: "Let the bullets fly a little longer. (Wait and see before judging.)",
        time: "July 2026",
      },
      {
        by: "Demis Hassabis",
        kind: "public",
        text: "Maybe we need one or two more breakthroughs before we’ll get to AGI.",
        time: "Davos, January 2026",
        via: "Fortune",
        src: "https://fortune.com/2026/01/23/deepmind-demis-hassabis-anthropic-dario-amodei-yann-lecun-ai-davos/",
      },
      {
        by: "Anonymous",
        text: "刚开始大家对电商也没感觉，起初万物互联大家都说是口号",
        en: "At first nobody felt anything about e-commerce either, and people said the “Internet of Everything” was only a slogan.",
        time: "August 2026",
      },
      {
        by: "Anonymous",
        text: "春江水暖鸭先知",
        en: "The duck is the first to know when the spring river warms. (Those closest to it feel the change first.)",
        time: "March 2026",
      },
      {
        by: "Yann LeCun",
        kind: "public",
        text: "« Ça ne fait aucun doute que ça arrivera à un moment ou à un autre »",
        en: "“There is no doubt it will happen at some point or another.”",
        time: "Paris, February 2025",
        via: "AFP / Futura",
        src: "https://www.futura-sciences.com/tech/actualites/intelligence-artificielle-ia-superintelligente-egale-humains-yann-lecun-ca-ne-fait-aucun-doute-ca-arrivera-119512/",
      },
      {
        by: "Anonymous",
        text: "大多非互联网行业对AI的冲击还没有任何感觉",
        en: "Most industries outside tech have not felt AI’s impact at all yet.",
        time: "September 2026",
      },
      {
        by: "Yoshua Bengio",
        kind: "public",
        text: "I don’t think we’re anywhere close today to the level of intelligence of a two-year-old child.",
        time: "December 2019",
        via: "IEEE Spectrum",
        src: "https://spectrum.ieee.org/artificial-intelligence-quotes/andrew-ng",
      },
      {
        by: "Anonymous",
        text: "UI比码农更焦虑",
        en: "UI designers are more anxious than the coders.",
        time: "May 2026",
      },
      {
        by: "孫正義 (Masayoshi Son)",
        kind: "public",
        text: "「このAGIの世界が今後10年以内にやってきます。」",
        en: "“This world of AGI will arrive within the next ten years.”",
        time: "SoftBank World, October 2023",
        via: "SoftBank",
        src: "https://www.softbank.jp/biz/blog/business/articles/202310/sbw2023-softbank-son-main-keynote/",
      },
      {
        by: "Vibe Coder",
        text: "很开心，技术发展，解放生产力，很期待未来",
        en: "Happy about it: technology moves forward and frees up productivity. I am looking forward to the future.",
        time: "May 2026",
      },
      {
        by: "Yann LeCun",
        kind: "public",
        text: "We’re never going to get to human-level intelligence by training LLMs or by training on text only. We need the real world.",
        time: "Davos, January 2026",
        via: "Fortune",
        src: "https://fortune.com/2026/01/23/deepmind-demis-hassabis-anthropic-dario-amodei-yann-lecun-ai-davos/",
      },
      {
        by: "Anonymous",
        text: "以后码农会去其他行业开发领域ai工具，就跟现在什么机构都有IT部门或者信息科一样，没准还有AI科",
        en: "Coders will move into other industries and build AI tools for each field, the way every organisation now has an IT department. Maybe there will be an AI department too.",
        time: "June 2026",
      },
      {
        by: "Fei-Fei Li",
        kind: "public",
        text: "AI is fundamentally an applied technology that’s going to serve our society.",
        time: "October 2016",
        via: "IEEE Spectrum",
        src: "https://spectrum.ieee.org/artificial-intelligence-quotes/andrew-ng",
      },
      {
        by: "Michael I. Jordan",
        kind: "public",
        text: "While the science-fiction discussions about AI and superintelligence are fun, they are a distraction.",
        time: "March 2021",
        via: "IEEE Spectrum",
        src: "https://spectrum.ieee.org/artificial-intelligence-quotes/andrew-ng",
      },
    ],
  },

  /* The card that invites a visitor to write (after the fireworks, at the bottle beside the notice board, and from the board). */
  letter: {
    title: "Share your thoughts",
    sub: "a tree hollow by the sea: say anything",
    body: "You made it to the end, and now it is your turn. Tell me anything: what AGI makes you feel (excited, uneasy, both), a story about you and making things, a secret wish, a question nobody has answered for you. Or write a note for a bottle, and someone walking these shores after you will find it.",
    button: "write to Cherry",
    small: "This opens your mail program with the subject already filled in; nothing is sent until you press send there. Notes for the bottles and the board are added by hand, so they appear a little later.",
    subject: "A note for the islands · Cherry Zhao",
    to: "cherryzhao2026@gmail.com",
  },

  /* The line shown when all six lanterns are lit. */
  finale: { ready: "All six lanterns are lit. Everyone is coming to the plaza." },
};
