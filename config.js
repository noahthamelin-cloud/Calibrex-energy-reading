/* =====================================================================
   INTERACTIVE CLIENT ACQUISITION  |  Coach config
   Coach: CalibreX (Etienne Dusseault)  ·  calibrex.bio

   Everything a person reads lives in this file. The engine (index.html) holds no coach content.

   Voice and writing rules (from Etienne's build brief, Nov 2026). Apply to every edit, by hand or by a model:
   - First person singular: "I", "me", "my day". Never "Etienne", "we", "our team" or "CalibreX recommends".
   - Talk to one person: "you", "your dinner", "your last panel". Contractions where speech has them.
   - Say what you would do ("I'd test the physical causes first"), never "it is recommended".
   - Say so when something is unknown or thinly researched, once, in plain words. No invented biography.
   - Give the fact and stop: a time on the clock, a food, a number of days, a named test. No closing line that restates.
   - Keep out: negative parallelism ("not X, it's Y"), forced threes, "serves as", trailing "-ing" analysis,
     inflated significance, "studies show", hedging stacks, em dashes, chat residue, hype words.
   - Words not to use: additionally, align with, boasts, crucial, deep dive, delve, enhance, foster, garner,
     highlight (verb), interplay, intricate, key (adjective), landscape, leverage, meticulous, multifaceted, pivotal,
     prioritize, robust, showcase, tapestry, testament, underscore, valuable, vibrant, journey, holistic, optimize your.
   - Once a thing has a name, keep it: the reading stays the reading.
   - Sentence case in source text (CSS uppercases the display face). No bold in running text, no emoji, no exclamation marks.
   - No placeholders shipped. Nothing says "medically supervised". Doses appear only where Etienne wrote them
     (his final copy dictation, v10, Nov 29 2026). Do not add doses he did not write.
   ===================================================================== */
window.ICA = {

  coach: {
    slug: "calibrex",                       // must equal COACH_SLUG on Netlify
    name: "CalibreX",
    owner: "Etienne",
    mark: "assets/brand/logo.svg",
    wordmark: "assets/brand/wordmark.svg",
    site: "https://calibrex.bio",
    tagline: "Precision Human Calibration"
  },

  /* The one offer: the fifteen-minute call. Cal.com is embedded on the results page
     with the person's name, email and reading already filled in. */
  booking: {
    calLink: "calibre-x/15min",
    url: "https://cal.com/calibre-x/15min"
  },

  /* Optional. Paste a YouTube or Vimeo link when the VSL is recorded; empty hides it. */
  /* Etienne's VSLs (YouTube, unlisted, portrait). Playlist "CalibreX", Nov 25 2026.
     results: one video per result and stage, shown under the reading. 06B has one video for every stage.
     closing: the VSL shown right before the booking calendar, for everyone.
     Swap any ID to change a video; an empty value hides that video. */
  video: {
    resultTitle: "On your result",
    closingTitle: "Before you book",
    results: {
      "01A": { starting: "nfpL5oax8IU", guessing: "slh0f7N29sI", plateaued: "8aZ9K3EzL0M" },
      "01B": { starting: "BF4XZivJDB8", guessing: "MpBaEEQZbF8", plateaued: "rjU2bIhHHXI" },
      "02A": { starting: "t1iwhcIDIsU", guessing: "T2HQc6BnK8w", plateaued: "HTqryNv8rCc" },
      "02B": { starting: "Mj4N2i1QN74", guessing: "i8hHcEVgh3k", plateaued: "237uLnPhNLc" },
      "03A": { starting: "yWAAEOkADY0", guessing: "gXWvzSTamUU", plateaued: "Iu7AhY_-1Ro" },
      "03B": { starting: "aiHUsRT_BMc", guessing: "GVWDZglfrOk", plateaued: "mKiDaiAa3o4" },
      "04A": { starting: "ZG52EYDD93o", guessing: "_2tgAqqiv_I", plateaued: "kOtQLY_WwRc" },
      "04B": { starting: "2EuIHz__WR0", guessing: "hwu_ZguMkmM", plateaued: "qJZvqedSbRE" },
      "05A": { starting: "RJqjFW7LZMs", guessing: "SuS83y2InHQ", plateaued: "L5ERVl0SwKk" },
      "05B": { starting: "CtD-_cw8vw8", guessing: "H1TWk6vQEc8", plateaued: "gapj_p4rrVA" },
      "06A": { starting: "NYCYlhCV5Yk", guessing: "82w7Kdwca98", plateaued: "EmkaaAmDDr4" },
      "06B": "ouUo9ekUOqw"
    },
    closing: "LaDqbKsGsIk"
  },

  /* The free download on the results page. Empty url hides it. */
  download: {
    url: "assets/CalibreX-Daily-Routine.pdf",
    code: "CAL-08 · FIELD NOTES",
    title: "My daily routine",
    body: "My day from 06:30 to 21:00, the over-the-counter stacks behind it, and why each one is there.",
    button: "Download the PDF"
  },

  /* ---------- Lead capture: between the last question and the reading ---------- */
  gate: {
    eyebrow: "CAL-01 · READING COMPLETE",
    heading: "Your reading is ready.",
    body: "Where should I send a copy? Your energy score, your five drivers and what could be driving them are on the next screen.",
    fields: [
      { key: "name",      label: "First name",      type: "text",  required: true,  autocomplete: "given-name" },
      { key: "email",     label: "Email",           type: "email", required: true,  autocomplete: "email" },
      { key: "phone",     label: "Mobile number",   type: "tel",   required: true,  autocomplete: "tel", hint: "Include your country code, for example +1 or +44." },
      { key: "channel",   label: "Best way to reach you", type: "choice", required: true, options: [["text","Text"],["whatsapp","WhatsApp"]] }
    ],
    consent: "By continuing you agree that I can contact you about your reading.",
    button: "Show my reading",
    note: "Your answers come to me only. Nothing is shared or sold."
  },

  assessment: {
    id: "energy",
    code: "CAL-01 · ENERGY READING",
    title: "The Energy Reading",
    headline: ["Where is your", "energy going?"],
    lede: "Fifteen questions. A reading of your energy and the five drivers behind it, measured against the optimal band.",
    meta: ["15 questions", "3 minutes", "Private"],
    privacy: "Self-reported, not a diagnosis. Your answers come to me only.",
    /* V2 qualification (Dec 2026): two one-tap questions after question 15, before the details screen.
       Not scored. Saved on the lead; "hot" = the first two answers of both. Specific options, not a yes/no on investing. */
    qualify: {
      label: "Before your reading",
      items: [
        { key: "when", q: "If you had a clear plan to fix this, when would you want to start?", hint: "Pick the closest.",
          opts: [["Now. This is a priority for me.", "now"], ["In the next one to three months.", "soon"], ["Later this year.", "later"], ["I'm just curious for now.", "curious"]] },
        { key: "invest", q: "What are you ready to put into fixing your energy?", hint: "Be honest. It helps me prepare for our conversation.",
          opts: [["Whatever it takes: time, effort and money, with the right help.", "all"], ["I'll invest real money if the plan makes sense.", "money"], ["Time and effort, but I'd rather do it myself.", "diy"], ["I'm not looking to spend on this right now.", "none"]] }
      ]
    },

    /* Band edges on the 0 to 100 scale. In range at 75 and up. */
    band: { optimal: 75, drifting: 50 },
    status: { optimal: "In range", drifting: "Drifting", out: "Out of range" },
    /* Headline energy = this share of the two energy questions + the rest from the five drivers. */
    energyWeight: 0.5,

    /* ---------- Questions ----------
       scenario: options are [text, stage or null]. Stage options tag the lead for Etienne.
       scale: 1 to 5 into a dimension. ends = [left label, right label]; left is always the worse end. */
    questions: [
      { type: "scenario", id: "moment", part: "P-00 · THE MOMENT", q: "Which of these sounds most like you?",
        hint: "Pick the closest. Nobody gets all of them.",
        opts: [
          ["It's 14:30, I'm fading at my desk and the fourth coffee isn't hitting.", null],
          ["Third snooze, after eight hours on the tracker. It's never enough.", null],
          ["03:10, wide awake again, staring at the ceiling.", null],
          ["Saturday on the couch, recovering from the week.", null],
          ["I snapped at someone at home over nothing, and felt awful after.", null],
          ["Nothing broke. It just slid, one busy quarter at a time.", null]
        ] },

      { type: "scale", key: "energy", part: "06:30 · ENERGY", q: "How do you feel in the first hour after you wake up?", ends: ["Wrecked", "Ready to go"] },
      { type: "scale", key: "energy", part: "14:30 · ENERGY", q: "How is your energy mid-afternoon on a normal workday?", ends: ["Running on fumes", "Same as 9 a.m."] },

      { type: "scale", key: "sleep", part: "03:10 · SLEEP", q: "How often do you wake in the night and struggle to get back to sleep?", ends: ["Most nights", "Rarely"] },
      { type: "scale", key: "sleep", part: "SNOOZE · SLEEP", q: "After a full night in bed, how rested do you actually feel?", ends: ["Never enough", "Fully rested"] },

      { type: "scale", key: "stress", part: "17:30 · STRESS LOAD", q: "How often do you finish work still wired or on edge?", ends: ["Most days", "Rarely"] },
      { type: "scale", key: "stress", part: "20:30 · STRESS LOAD", q: "By the evening, how much patience is left for the people at home?", ends: ["Nothing left", "Plenty"] },

      { type: "scale", key: "recovery", part: "SAT · RECOVERY", q: "What do your weekends usually go to?", ends: ["Recovering", "Doing things"] },
      { type: "scale", key: "recovery", part: "18:00 · RECOVERY", q: "After a hard workout or a heavy week, how fast do you bounce back?", ends: ["Takes days", "Next morning"] },

      { type: "scale", key: "fuel", part: "CUPS · FUEL", q: "How much does your day depend on caffeine?", ends: ["Can't function without it", "Optional"] },
      { type: "scale", key: "fuel", part: "MEALS · FUEL", q: "How steady are your meals and water through the day?", ends: ["Skipped and grabbed", "Regular"] },

      { type: "scale", key: "focus", part: "AM · FOCUS", q: "How long can you hold deep focus before your mind drifts?", ends: ["Minutes", "Hours"] },
      { type: "scale", key: "focus", part: "PM · FOCUS", q: "How often does the hard call get pushed to tomorrow?", ends: ["Most days", "Rarely"] },

      { type: "scenario", id: "tried", part: "SHELF · WHAT YOU'VE TRIED", q: "What have you tried so far?",
        opts: [
          ["Honestly, not much. Coffee and pushing through.", "starting"],
          ["A shelf of supplements and whatever the last podcast recommended.", "guessing"],
          ["Bloodwork, training, diet, sleep hygiene. All of it, and still flat.", "plateaued"]
        ] },
      { type: "scenario", id: "labs", part: "LAB · BLOODWORK", q: "The last time you had bloodwork, what happened?",
        opts: [
          ["I haven't had any in a while.", "starting"],
          ["I had it done but I'm not sure what most of it meant.", "guessing"],
          ["Everything came back normal. I don't feel normal.", "plateaued"]
        ] }
    ],

    /* The five drivers. Order breaks ties for primary drift (fundamentals first).
       Each driver has two results: "a" belongs to its first question, "b" to its second.
       Inside the primary drift, the lower of the two answers picks the result; a tie goes to "a".
       Each result: headline, lead, causes (k, name, why, tell, fix[]), tree (tier now|home|panel, q, how, out[{a, m, go[]}]),
       actions (three, safe whatever the cause), outcome, pdf, call (dashboard only), opener (dashboard only).
       Copy: Etienne's build brief, Nov 25 2026. */
    driverOrder: ["sleep", "stress", "recovery", "fuel", "focus"],
    drivers: {
      "sleep": {
        "label": "Sleep",
        "code": "D-01",
        "area": "Protocols doc Stack 04 · Sleep",
        "results": {
          "a": {
            "id": "01A",
            "name": "Awake at 03:10",
            "headline": "You're waking up at 3AM. Let's find out why.",
            "lead": "You wake in the night and struggle to get back to sleep. I can think of about ten different potential causes. The situation I've seen the most with my clients is that blood sugar drops and there isn't enough glycogen stored in the liver to support it. This leads to a surge in stress hormones like adrenaline and cortisol. This is a survival mechanism. When this happens in the middle of the night, we get jolted awake because the body is alerting us to go find more resources.",
            "causes": [
              {
                "k": "A",
                "name": "Blood sugar runs out overnight",
                "why": "The human body is intelligent. When we eat carbohydrates, the liver stores some in the form of glycogen. This storage system exists to ensure that our blood sugar remains stable. When the store runs low, the adrenal glands mobilize adrenaline and cortisol to break down lean tissue, which then converts to usable glycogen for your liver to stabilize blood sugar. Adrenaline tends to peak between one and three in the morning.",
                "tell": "you wake up with a pounding heart or a busy head, you're in a calorie deficit, your dinner was light, early or low in carbohydrates and eating something helps get you back to sleep.",
                "fix": [
                  "Make dinner the larger meal: potatoes or rice, protein, salt. Add in most of your dietary fats during this window to help slow absorption for overnight energy storage.",
                  "Have something small, sweet and salty at bedtime (milk with honey and a pinch of salt, or fruit with cheese).",
                  "Avoid a large protein meal with no carbohydrates in the evening.",
                  "Before bed I take 500mg of magnesium glycinate, 5g of glycine and 1g of L-theanine. Magnesium calms down nerve activity, glycine lowers core body temperature, which is one of the signals that starts sleep, and L-theanine relaxes you without sedating you.",
                  "Try 500mg of phosphatidylserine in the evening. In trials it reduces the rise in cortisol after physical stress, and you want cortisol at its lowest overnight."
                ]
              },
              {
                "k": "B",
                "name": "Alcohol",
                "why": "Alcohol shortens the time it takes to fall asleep but tampers with your sleep cycles. This happens mostly in the second half of the night, and that's when you wake up.",
                "tell": "it happens on the nights you drink, even one or two, and you fell asleep fast.",
                "fix": [
                  "Three nights with zero alcohol and compare.",
                  "If you drink, finish early in the evening and with plenty of food.",
                  "Try taking GlyNAC (glycine mixed with NAC) before having some drinks. This can reduce the negative effects of alcohol."
                ]
              },
              {
                "k": "C",
                "name": "Caffeine hasn't cleared yet",
                "why": "Caffeine can take a while to metabolize in some people which can tamper with your deep sleep if there is too much of it in your system during your sleep window. Adenosine builds up in the brain while you're awake and makes you sleepy, and caffeine works by blocking it. A coffee after noon can still be in your system at midnight.",
                "tell": "your last coffee, tea or energy drink is after noon, and you wake up alert with no hunger.",
                "fix": [
                  "Move the last caffeine to noon for a week. Limit total caffeine to a maximum of 400mg a day.",
                  "Have your coffee with food and a bit of sugar. Caffeine on an empty stomach raises stress hormones, and you want those low by the evening. In general seek to increase overall carbohydrate consumption to meet the metabolic demands of the caffeine.",
                  "Try 400-600mg of L-theanine, this greatly reduces the anxiety driven effects of the caffeine and allows the brain to enter a slower wave state for sleep."
                ]
              },
              {
                "k": "D",
                "name": "The airway keeps closing",
                "why": "in some cases your airways can get blocked. If this happens during sleep, oxygen drops and the brain wakes you up to restart breathing. It can happen dozens of times an hour. Most common in people with higher BMI but lean people can have this too, through jaw shape, tonsils or the nose. This is a condition known as sleep apnea.",
                "tell": "you snore, wake gasping, wake with a dry mouth or a headache, or get up to urinate.",
                "fix": [
                  "Record one night of audio on your phone to see if you snore.",
                  "If your nose is blocked, try using a nasal strip or a saline rinse (made with boiled and cooled water) to open the airway.",
                  "If you're snoring with pauses, that warrants a sleep study. Be mindful of using mouth tape. It's great to stop any potential mouth breathing but if your nasal airway is blocked, this can be dangerous. Make sure you're breathing fine through your nose while you sleep first."
                ]
              },
              {
                "k": "E",
                "name": "The bladder",
                "why": "A full bladder will wake you up.",
                "tell": "the first thing you notice on waking is needing to urinate.",
                "fix": [
                  "Most conventional advice tells you to drink multiple liters of water per day. You don't need to drink nearly as much liquid as you think. It's much more important to make sure you are hydrated with adequate electrolytes. Do most of your drinking before late afternoon, with electrolytes. Don't drink too much before bed.",
                  "If it is more than once a night most nights, tell your doctor."
                ]
              },
              {
                "k": "F",
                "name": "Reflux",
                "why": "Stomach acid reaching the throat can wake you up, often without obvious heartburn.",
                "tell": "you wake with a cough, a sour taste or a burning chest, and it is worse after a late, large or fatty dinner or after alcohol.",
                "fix": [
                  "Finish dinner at least three hours before bed and keep it lower in fat.",
                  "Raise the head of the bed a few centimetres. As a bonus this also encourages healthy glymphatic drainage, a process your body performs during sleep to clear out metabolic waste.",
                  "If this is you, skip the bedtime snack from cause A."
                ]
              },
              {
                "k": "G",
                "name": "The room",
                "why": "If your room is too hot, there's too much light, maybe some noise, all of this can cause wakes.",
                "tell": "you wake hot or sweating, you sleep fine in other beds, or the waking lines up with elevated room temperature, too much light or ambient noise.",
                "fix": [
                  "Keep the room cold, you should feel a bit chilly if you aren't using a blanket.",
                  "Make sure the room is pitch black. Use blackout curtains for windows that leak in light. Cover any LED indicators with black tape.",
                  "Use earplugs if there is too much noise."
                ]
              },
              {
                "k": "H",
                "name": "Restless legs or pain",
                "why": "An urge to move the legs, or a joint that hurts when you lie on it can definitely cause wakes.",
                "tell": "the legs feel restless in the evening and better when you move, or one position always wakes you.",
                "fix": [
                  "Ask for ferritin and transferrin saturation; low iron is a known cause of restless legs. Don't take iron without seeing the result first.",
                  "Review evening caffeine, alcohol and antihistamines, which make it worse.",
                  "Try 600mg of magnesium glycinate and 800mg of L-theanine before bed, this can help calm down the muscles."
                ]
              },
              {
                "k": "I",
                "name": "Nicotine or medication",
                "why": "Nicotine is a stimulant with a short life, and some medicines disturb sleep.",
                "tell": "you smoke or vape in the evening, or the wake ups started after a new prescription.",
                "fix": [
                  "No nicotine at least two hours before bed.",
                  "Ask a pharmacist about timing. Do not stop anything prescribed."
                ]
              },
              {
                "k": "J",
                "name": "Thyroid",
                "why": "A sluggish thyroid (hypothyroidism) leaves the liver with little stored sugar, which leads back to cause A. Many people have subclinical or undiagnosed hypothyroidism in 2026. It's also not something that a blood test would really catch because it doesn't determine actual tissue + intra cellular concentration of thyroid hormone.",
                "tell": "you wake hot and damp or you run cold all day with cold hands and feet.",
                "fix": [
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "On a blood test, look for TSH, ideally it would be below 1. A higher value could be an indication of a lagging thyroid.",
                  "Selenium is part of the enzymes that convert T4 into active T3. I take 200mcg every now and then, a daily dose isn't needed because the body stores it. Stay under 400mcg a day from all sources. A dozen oysters a week covers it too."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "Do you snore, wake gasping, or wake with a dry mouth or a headache?",
                "how": "",
                "out": [
                  {
                    "a": "Yes",
                    "m": "Your airway comes first. Record a night of audio and get a sleep study if there are pauses.",
                    "go": [
                      "D"
                    ]
                  },
                  {
                    "a": "No",
                    "m": "Go to the next question.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "What is the first thing you notice when you wake?",
                "how": "",
                "out": [
                  {
                    "a": "Needing to urinate",
                    "m": "Bladder, and check the airway question again.",
                    "go": [
                      "E",
                      "D"
                    ]
                  },
                  {
                    "a": "Heat, noise or light",
                    "m": "The room.",
                    "go": [
                      "G"
                    ]
                  },
                  {
                    "a": "A cough, sour taste or burning",
                    "m": "Reflux.",
                    "go": [
                      "F"
                    ]
                  },
                  {
                    "a": "Legs or pain",
                    "m": "",
                    "go": [
                      "H"
                    ]
                  },
                  {
                    "a": "Nothing. Just awake.",
                    "m": "Go to the next question.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "On the nights it happens, did you drink, or have caffeine after noon?",
                "how": "",
                "out": [
                  {
                    "a": "Alcohol",
                    "m": "Three nights with zero alcohol is the test.",
                    "go": [
                      "B"
                    ]
                  },
                  {
                    "a": "Caffeine",
                    "m": "One week with the last cup at noon is the test.",
                    "go": [
                      "C"
                    ]
                  },
                  {
                    "a": "Neither",
                    "m": "Go to the home test. (Next section)",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Five mornings: take your pulse and temperature on waking, then again forty minutes after breakfast.",
                "how": "Before getting out of bed. Hold a basal thermometer snugly in your armpit for 10 minutes and count your pulse for a full minute.",
                "out": [
                  {
                    "a": "Fast pulse on waking that settles after you eat",
                    "m": "Stress hormones were holding your blood sugar up overnight. Look at dinner and the bedtime snack first.",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Temperature under about 36.6 °C (98 °F) and a slow pulse, both rising after breakfast",
                    "m": "A slow metabolic rate but not necessarily hypothyroidism, which would be more likely if temperature dropped after breakfast.",
                    "go": [
                      "J"
                    ]
                  },
                  {
                    "a": "Both ordinary, little change",
                    "m": "Your thyroid is probably fine.",
                    "go": [
                      "B",
                      "C",
                      "G"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Fasting glucose, fasting insulin, HbA1c",
                "how": "",
                "out": [
                  {
                    "a": "Insulin high while glucose is normal, or HbA1c creeping up",
                    "m": "Your body is working hard to keep blood sugar stable, which fits with the night dips. Take it to your doctor.",
                    "go": [
                      "A"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3, and total cholesterol",
                "how": "",
                "out": [
                  {
                    "a": "Any of those three",
                    "m": "TSH above 1, free T3 in the lower part of its range, or cholesterol that has crept up. Any of these can point to a sluggish thyroid. Compare it with your waking temperature and take it to your doctor.",
                    "go": [
                      "J"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Ferritin with transferrin saturation",
                "how": "",
                "out": [
                  {
                    "a": "Low ferritin with low saturation",
                    "m": "Iron, if your legs are restless.",
                    "go": [
                      "H"
                    ]
                  }
                ]
              }
            ],
            "actions": [
              [
                "19:30",
                "Dinner with carbohydrates, protein, salt and most of your fats for the day, finished three hours before bed.",
                "Enough to carry you through the night, early enough that reflux isn't a factor."
              ],
              [
                "Evening",
                "No alcohol, and no caffeine after noon.",
                "Rules out two of the ten causes in one night."
              ],
              [
                "On waking",
                "Pulse and temperature before you get up. Write them down.",
                "Day one of the home test."
              ]
            ],
            "outcome": ["03:10","Asleep","You sleep through the night in one piece, and you are up before the alarm because you are done sleeping."],
            "pdf": "page 5, the 19:30 dinner and the 21:00 wind-down, and Stack 07 · Sleep.",
            "call": "Ask which causes they marked. Then dinner (what and when), weeknight drinks, snoring, and whether eating at 03:10 has ever put them back to sleep.",
            "opener": "The night waking stood out. When you wake, what is the first thing you notice?"
          },
          "b": {
            "id": "01B",
            "name": "Eight hours, never enough",
            "headline": "You're getting your eight hours but still waking up tired. Let's find out why.",
            "lead": "You spend a full night in bed and wake up feeling like you barely slept. I can think of about eleven causes, and they fall into four groups. Something keeps breaking up your sleep without you remembering it, your sleep is happening at the wrong time for your body clock, your sleep cycles are getting fragmented or the tiredness is coming from somewhere other than sleep. In my experience, the usual cause has nothing to do with sleep itself, but a bottleneck in micronutrients & minerals. The first cause I'd look at is your breathing, because it's the highest return for the amount of effort it takes.",
            "causes": [
              {
                "k": "A",
                "name": "The airway keeps closing",
                "why": "This is sleep apnea. Your airway narrows or closes while you sleep, oxygen drops, and the brain pulls you out of deep sleep just enough to restart breathing. It can happen dozens of times an hour and you won't remember any of it. You were in bed for eight hours but very little of it was deep sleep. It's most common in people with higher BMI but lean people can have this too, through jaw shape, tonsils or the nose.",
                "tell": "you snore, someone has seen you stop breathing, you wake up with a dry mouth or a headache, you get up to urinate at night, or you're sleepy during the day.",
                "fix": [
                  "Record one night of audio on your phone to see if you snore.",
                  "If you're snoring with pauses, that warrants a sleep study.",
                  "If your nose is blocked, try a nasal strip or a saline rinse (made with boiled and cooled water). Be mindful of using mouth tape. It's great to stop any potential mouth breathing but if your nasal airway is blocked, this can be dangerous. Make sure you're breathing fine through your nose while you sleep first."
                ]
              },
              {
                "k": "B",
                "name": "Caffeine is cutting into your deep sleep",
                "why": "Adenosine builds up in the brain while you're awake and makes you sleepy. Caffeine works by blocking it. It can take a while to metabolize in some people, so a coffee after noon can still be in your system at midnight. You might fall asleep without any trouble, but you get less deep sleep while it's there. The other thing to consider is that caffeine is a powerful metabolic stimulant. You need enough fuel to match the increased metabolic demands, otherwise you risk the body going into survival mode and producing more stress hormones that can keep you on high alert.",
                "tell": "you have caffeine after noon and you fall asleep without trouble.",
                "fix": [
                  "No caffeine after noon for a couple of weeks. Limit total caffeine to a maximum of 400mg a day.",
                  "Have your coffee with food and a bit of sugar. Caffeine on an empty stomach raises stress hormones, and you want those low by the evening. In general seek to increase overall carbohydrate consumption to meet the metabolic demands of the caffeine.",
                  "Try 400-600mg of L-theanine, this greatly reduces the anxiety driven effects of the caffeine and allows the brain to enter a slower wave state for sleep."
                ]
              },
              {
                "k": "C",
                "name": "Alcohol & Benzos",
                "why": "Alcohol helps you fall asleep faster but tampers with your sleep cycles, mostly in the second half of the night. You stay asleep, but the sleep feels lighter and more fragmented. This mechanism is also well documented among most sedative medications, especially benzodiazepines.",
                "tell": "your worst mornings come after an evening with a drink.",
                "fix": [
                  "Two weeks with zero alcohol on work nights and compare.",
                  "If you drink, finish early in the evening and with plenty of food.",
                  "If you are taking any sedative medications, try tapering the dosage very slowly over the course of a couple weeks. If you're taking benzos, be careful not to stop them abruptly.",
                  "Try taking GlyNAC (glycine mixed with NAC) before having some drinks. This can reduce the negative effects of alcohol."
                ]
              },
              {
                "k": "D",
                "name": "Your body clock is running late",
                "why": "Our biology runs on light. Morning sunlight tells our body the day has started, which dictates our cortisol rhythm, testosterone output, dopamine signaling and the nighttime melatonin rise. If you get very little morning light, or your wake time keeps moving, this signaling is disrupted. You end up having all this energy when you want to sleep but super tired when you want to be awake and alert.",
                "tell": "you wake up more than an hour later on weekends, you don't get sleepy until late, and Monday is the morning you dread the most.",
                "fix": [
                  "Force the same wake time, seven days a week. Even if it sucks for the first few days.",
                  "Get outside within an hour of waking, for at least 15 minutes. The millions of photosensitive neurons behind your eyes will thank you.",
                  "Dim the lights in the evening and close the screens by 21:00. Make sure the bedroom is pitch black.",
                  "Try 5g of glycine before bed. It lowers core body temperature, which is one of the signals that starts sleep."
                ]
              },
              {
                "k": "E",
                "name": "Less sleep than you think",
                "why": "Time in bed and time asleep are two different numbers. Your eight hours could really be six and a half.",
                "tell": "you need the alarm every day, and on vacation you sleep an hour or two longer and feel fine.",
                "fix": [
                  "Count back from your wake time and go to bed thirty minutes earlier for two weeks."
                ]
              },
              {
                "k": "F",
                "name": "Sleeping cold",
                "why": "The room should be cold but your body should be warm. The amount of deep sleep your body gets is proportional to body temperature, mediated by your metabolic rate. When your metabolic rate is low, which usually comes back to a sluggish thyroid, you go to bed with cold hands and feet, you sleep light, you dream a lot but miss out on that deep slow wave sleep you need to recover fully. Many people have subclinical or undiagnosed hypothyroidism in 2026. It's also not something that a blood test can reliably catch because it doesn't determine actual tissue and intracellular concentration of thyroid hormone, so I'd start with temperature.",
                "tell": "your hands and feet are cold at bedtime and your waking temperature is low. Also if your room is too hot.",
                "fix": [
                  "Take a hot shower or bath before bed, or wear socks.",
                  "Have something sweet and salty at bedtime (milk with honey and a pinch of salt). This raises body temperature.",
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "On a blood test, look for TSH, ideally it would be below 1. A higher value could be an indication of a lagging thyroid.",
                  "Selenium is part of the enzymes that convert T4 into active T3. I take 200mcg every now and then, a daily dose isn't needed because the body stores it. Stay under 400mcg a day from all sources. A dozen oysters a week covers it too."
                ]
              },
              {
                "k": "G",
                "name": "Stress hormones through the night",
                "why": "When dinner is light or low in carbohydrates, the liver runs out of glycogen partway through the night. Adrenaline and cortisol get released to keep blood sugar stable, and adrenaline tends to peak between one and three in the morning. Sometimes that jolts you awake. Other times you stay asleep but it stays shallow, and you wake up with a fast pulse and no appetite.",
                "tell": "you wake up briefly several times a night, your pulse is fast in the morning, and breakfast doesn't appeal to you.",
                "fix": [
                  "Make dinner the larger meal: potatoes or rice, protein, salt. Add in most of your dietary fats during this window to help slow absorption for overnight energy storage.",
                  "Have something small, sweet and salty at bedtime (milk with honey and a pinch of salt, or fruit with cheese).",
                  "Avoid a large protein meal with no carbohydrates in the evening.",
                  "Before bed I take 500mg of magnesium glycinate, 5g of glycine and 1g of L-theanine. Magnesium calms down nerve activity, glycine lowers core body temperature, which is one of the signals that starts sleep, and L-theanine relaxes you without sedating you.",
                  "Try 500mg of phosphatidylserine in the evening. In trials it reduces the rise in cortisol after physical stress, and you want cortisol at its lowest overnight."
                ]
              },
              {
                "k": "H",
                "name": "Restless legs or low iron",
                "why": "Your legs can keep moving through the night without fully waking you up, and that breaks up your sleep. Low iron is a known cause.",
                "tell": "you feel an urge to move your legs in the evening when you're resting, or your partner says you kick.",
                "fix": [
                  "Ask for ferritin and transferrin saturation; low iron is a known cause of restless legs. Don't take iron without seeing the result first.",
                  "Review evening caffeine, alcohol and antihistamines, which make it worse.",
                  "Try 600mg of magnesium glycinate and 800mg of L-theanine before bed, this can help calm down the muscles."
                ]
              },
              {
                "k": "I",
                "name": "Wake ups you don't remember",
                "why": "Pain, reflux, heat, noise, a partner, a pet, kids. Each one can pull you out of deep sleep for a few seconds, dozens of times a night, and you won't remember any of it in the morning.",
                "tell": "your tracker shows a lot of awakenings, or you sleep better alone or away from home.",
                "fix": [
                  "Find the main disruptor and remove it for a week before you try anything else.",
                  "Keep the room cold and pitch black. Use blackout curtains for windows that leak in light, cover any LED indicators with black tape, and use earplugs if there is too much noise."
                ]
              },
              {
                "k": "J",
                "name": "Medication and sleep aids",
                "why": "Sedating antihistamines, some antidepressants, cannabis and melatonin taken late can all leave you groggy the next morning. Being sedated for eight hours is different from sleeping for eight hours.",
                "tell": "the tired mornings started with something you take, or you use something to get to sleep.",
                "fix": [
                  "Don't stop taking anything prescribed. Aside from that, take out one sleep aid at a time to see what's causing the disruption. Anti histamines in particular like Benadryl are notorious for causing next day grogginess due to the anti-cholinergic mechanism."
                ]
              },
              {
                "k": "K",
                "name": "A cause outside of sleep",
                "why": "Sometimes the sleep is fine and the energy is missing for another reason. Anemia, low iron, a sluggish thyroid, low vitamin D, poor blood sugar control, a lingering infection and depression all feel exactly like bad sleep.",
                "tell": "you're tired all day no matter how the night went, and it has been more than three months.",
                "fix": [
                  "Get the blood markers in the checks below, then take the results to your doctor.",
                  "Make sure you get in your micronutrients and minerals. In my experience this is the usual bottleneck. Weekly beef liver and oysters is enough to cover most of it, and magnesium is the one I take every day: 500mg of magnesium malate in the morning and 500mg of magnesium glycinate before bed."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "Snoring, pauses, dry mouth, morning headache, or urinating at night?",
                "how": "",
                "out": [
                  {
                    "a": "Yes to any",
                    "m": "Your airway comes first.",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "No",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "Restless legs in the evening, or told you kick?",
                "how": "",
                "out": [
                  {
                    "a": "Yes",
                    "m": "",
                    "go": [
                      "H"
                    ]
                  },
                  {
                    "a": "No",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "Is your weekend wake time more than an hour later than weekdays?",
                "how": "",
                "out": [
                  {
                    "a": "Yes",
                    "m": "Your body clock.",
                    "go": [
                      "D"
                    ]
                  },
                  {
                    "a": "No",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "With no alarm for a week, what happens?",
                "how": "Think of your last vacation.",
                "out": [
                  {
                    "a": "You sleep longer and feel fine",
                    "m": "You're short on sleep.",
                    "go": [
                      "E"
                    ]
                  },
                  {
                    "a": "You sleep longer and still feel flat",
                    "m": "Something is breaking up your sleep, or the cause is outside of it.",
                    "go": [
                      "A",
                      "I",
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Record one night of audio.",
                "how": "Any snore-recording app will do.",
                "out": [
                  {
                    "a": "Snoring, gasps or silences",
                    "m": "Sleep study.",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Quiet",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Five mornings: pulse and temperature on waking, then forty minutes after breakfast.",
                "how": "",
                "out": [
                  {
                    "a": "Temperature under about 36.6 °C (98 °F), slow pulse",
                    "m": "Sleeping cold.",
                    "go": [
                      "F"
                    ]
                  },
                  {
                    "a": "Fast pulse on waking that settles after eating",
                    "m": "Stress hormones through the night.",
                    "go": [
                      "G"
                    ]
                  },
                  {
                    "a": "Ordinary",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Two weeks: one wake time, morning daylight, last caffeine at noon, no alcohol on work nights.",
                "how": "Score each morning from 1 to 5.",
                "out": [
                  {
                    "a": "Mornings improve",
                    "m": "It was timing or stimulants. Add them back one at a time to see which.",
                    "go": [
                      "B",
                      "C",
                      "D"
                    ]
                  },
                  {
                    "a": "No change",
                    "m": "Take the panel.",
                    "go": [
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Ferritin with transferrin saturation and a full blood count",
                "how": "",
                "out": [
                  {
                    "a": "Low ferritin, low saturation or low hemoglobin",
                    "m": "Iron or anemia.",
                    "go": [
                      "H",
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3, and total cholesterol",
                "how": "",
                "out": [
                  {
                    "a": "Any of those three",
                    "m": "TSH above 1, free T3 in the lower part of its range, or cholesterol that has crept up. Any of these can point to a sluggish thyroid. Compare it with your waking temperature and take it to your doctor.",
                    "go": [
                      "F"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Fasting glucose, fasting insulin, HbA1c; vitamin D (25-OH)",
                "how": "",
                "out": [
                  {
                    "a": "Insulin high, or HbA1c creeping up",
                    "m": "Fits with stress hormones running at night.",
                    "go": [
                      "G"
                    ]
                  },
                  {
                    "a": "Vitamin D low",
                    "m": "Correct it with your doctor and retest.",
                    "go": [
                      "K"
                    ]
                  }
                ]
              }
            ],
            "actions": [
              [
                "06:30",
                "Get up at the time you'll keep all week, then get outside for fifteen minutes.",
                "This sets your body clock, and every other test gets read against it."
              ],
              [
                "Noon",
                "Last caffeine of the day.",
                "Rules caffeine in or out within two weeks."
              ],
              [
                "Tonight",
                "Record the night's audio.",
                "Your airway is the one cause no routine can fix, so we check it first."
              ]
            ],
            "outcome": ["06:10","Up before the alarm","You wake up because you're done sleeping, with energy to spend on the first hour."],
            "pdf": "page 2, the 06:30 wake-up; page 5, the 21:00 wind-down; Stack 07 · Sleep.",
            "call": "Ask about snoring first, then the last coffee, weekend wake time and what the hour before bed looks like. A yes on snoring goes to a sleep study before any protocol.",
            "opener": "Full nights that don't restore you stood out. Has anyone ever told you that you snore?"
          }
        }
      },
      "stress": {
        "label": "Stress Load",
        "code": "D-02",
        "area": "Protocols doc Stack 11 · Cortisol / nervous system",
        "results": {
          "a": {
            "id": "02A",
            "name": "Still wired at 17:30",
            "headline": "You finish work and you're still wired. Let's find out what's keeping you switched on.",
            "lead": "You get home, work is finished and you want to unwind but you're still on edge. That feeling is your nervous system locked into a hyper arousal state. This situation is very common and not necessarily a bad thing, it just depends on what you are optimizing for. Assuming you would rather tune down your stress load, the first thing I would look at is food intake. When you go the whole afternoon on coffee and nothing else, blood sugar drops and the body releases adrenaline and cortisol to bring it back up. Those hormones take a significant amount of time to clear and will keep you in a hyper aroused state.",
            "causes": [
              {
                "k": "A",
                "name": "Nothing eaten since lunch",
                "why": "When blood sugar drops, the adrenal glands release adrenaline and cortisol to raise it back up. If your afternoon is coffee and no food, you're running on those two hormones for hours. They keep you alert and productive, which is why it's easy to miss, but they're still in your system when you get home.",
                "tell": "you eat nothing between lunch and dinner, your hands are cold late in the day, and you calm down within half an hour of eating.",
                "fix": [
                  "At 15:30 have fruit or juice with something salty. No coffee with it.",
                  "Make sure lunch has carbohydrates and protein."
                ]
              },
              {
                "k": "B",
                "name": "Caffeine, too much or too late",
                "why": "Caffeine is a metabolic stimulant. It raises the rate at which your cells use energy. That's great when there is fuel to meet the demand. When there isn't, the body releases stress hormones to make up the difference, and the lift you feel is really adrenaline. It also takes a while to metabolize, so a cup after noon can still be in your system when you get home.",
                "tell": "you have three or more cups, or any after 14:00, and you feel tired and wired at the same time.",
                "fix": [
                  "Two cups, both with food, the last one at noon.",
                  "Put sugar or milk in the cup. I have my espresso with sugar, with breakfast.",
                  "Try 400-600mg of L-theanine with your coffee, this greatly reduces the anxiety driven effects of the caffeine."
                ]
              },
              {
                "k": "C",
                "name": "Low salt",
                "why": "I really want to emphasize the importance of salt, because we can use so much more than we think and what we have been taught is the reasonable limit. Most conventional advice tells you to cut back. When sodium runs low, the body raises adrenaline to compensate. Sodium also helps keep blood sugar stable. Water follows sodium. Without enough salt, most of what you drink passes straight through. Sodium also helps to keep Aldosterone in check, which can also be responsible for arousal.",
                "tell": "you avoid salt or sweat a lot, you get light-headed when you stand up, or you crave salty food.",
                "fix": [
                  "Salt your food to taste. Your taste for salt is a good guide to how much you need at first but you can actually start to gradually push past this. Don't worry about blood pressure, this is a misunderstanding of how sodium works in the body.",
                  "If you exercise heavily, you'll lose more salt via sweat, so you should consume more of it.",
                  "Add electrolytes to your first glass of water. Mine has a small pinch of salt, 1g of potassium chloride and 500mg of magnesium malate. Sodium holds water in the blood and potassium holds it inside your cells."
                ]
              },
              {
                "k": "D",
                "name": "Fast, shallow breathing",
                "why": "Sitting for hours in front of a screen might have you holding your breath and breathing from the upper chest without noticing, which keeps your heart rate up. Slow breathing with long exhales does the opposite: it increases vagal activity and lowers heart rate. Sitting for too long also worsens breathing due to posture degradation over time.",
                "tell": "you sigh or yawn a lot, your chest or jaw is tight, or your fingers tingle.",
                "fix": [
                  "Five minutes at about six breaths a minute, with the exhale longer than the inhale.",
                  "Breathe through your nose at the desk. Get up frequently to move around."
                ]
              },
              {
                "k": "E",
                "name": "Hard training late",
                "why": "A hard session in the evening raises adrenaline for hours afterwards.",
                "tell": "you're only wired on the evenings you train.",
                "fix": [
                  "Move hard sessions before 17:00, or keep the evening ones easy.",
                  "Try 500mg of phosphatidylserine after an evening session. In trials it reduces the rise in cortisol after physical stress."
                ]
              },
              {
                "k": "F",
                "name": "A short night before",
                "why": "Sleep deprivation causes the entire system to lag behind. Insulin signaling stalls, hormones are depleted but paradoxically this can actually result in elevated stress, heart rate and energy consumption, leading to a \"tired but wired\" kind of feeling.",
                "tell": "the wired evenings come after nights with clear sleep deprivation.",
                "fix": [
                  "Work through the Sleep result first."
                ]
              },
              {
                "k": "G",
                "name": "Scrolling your phone constantly",
                "why": "News and social feeds fill every pause with something to react to, so your nervous system never gets a break during the day. As a high functioning person, it's a really good idea to relentlessly audit your intake of external stimuli. This directly feeds into your ongoing mental/emotional state and stress levels.",
                "tell": "the phone is in your hand in every elevator, line and break.",
                "fix": [
                  "Add time limits to your apps in the phone's settings. If you keep skipping them just delete the apps completely. You're honestly not missing as much as you think. Human civilization was never historically able to know the thoughts and opinions of people halfway across the world."
                ]
              },
              {
                "k": "H",
                "name": "A sluggish thyroid covered by adrenaline",
                "why": "When the thyroid is underactive, the body often compensates with adrenaline to keep energy up. Stress hormones then slow the conversion of T4 into T3, the active thyroid hormone, so the state feeds itself. In a study of working hours, hypothyroidism was 2.6 times as common in people working 53 to 83 hours a week as in those working 36 to 42. Many people have subclinical or undiagnosed hypothyroidism in 2026. It's also not something that a blood test would really catch because it doesn't determine actual tissue and intracellular concentration of thyroid hormone, so I'd start with temperature.",
                "tell": "you run cold, your waking temperature is low while your pulse is fast, and this has built up over months.",
                "fix": [
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "On a blood test, look for TSH, ideally it would be below 1. A higher value could be an indication of a lagging thyroid.",
                  "Selenium is part of the enzymes that convert T4 into active T3. I take 200mcg every now and then, a daily dose isn't needed because the body stores it. Stay under 400mcg a day from all sources. A dozen oysters a week covers it too."
                ]
              },
              {
                "k": "I",
                "name": "Stimulants and medication",
                "why": "Nicotine, pre-workout powders, decongestants, ADHD medication and a thyroid dose that's too high can all do this.",
                "tell": "the wired feeling tracks with something you take.",
                "fix": [
                  "This is kinda tricky because if you're taking stimulants in the first place it means that you probably need them but at the same time they can backfire and leave you with less net energy than before. I would just audit everything you're taking. If anything is prescribed keep taking it but maybe look towards tapering off."
                ]
              },
              {
                "k": "J",
                "name": "Alcohol as the off switch",
                "why": "A drink brings you down for about an hour. After that it raises your heart rate and tampers with your sleep cycles, mostly in the second half of the night, so you start tomorrow from a higher baseline.",
                "tell": "you need a drink to come down.",
                "fix": [
                  "Swap it for the 15:30 snack and the slow breathing for one week and compare.",
                  "If you drink, finish early in the evening and with plenty of food.",
                  "Try taking GlyNAC (glycine mixed with NAC) before having some drinks. This can reduce the negative effects of alcohol."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "Are you also wired on weekends and on vacation?",
                "how": "",
                "out": [
                  {
                    "a": "Yes",
                    "m": "The workday isn't the cause.",
                    "go": [
                      "B",
                      "H",
                      "I"
                    ]
                  },
                  {
                    "a": "No",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "What do you eat between lunch and 17:30?",
                "how": "",
                "out": [
                  {
                    "a": "Nothing, or coffee",
                    "m": "Fuel is the first suspect.",
                    "go": [
                      "A",
                      "B"
                    ]
                  },
                  {
                    "a": "A proper snack",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "On the wired days, did you train after 18:00 or go short on sleep the night before?",
                "how": "",
                "out": [
                  {
                    "a": "Trained late",
                    "m": "",
                    "go": [
                      "E"
                    ]
                  },
                  {
                    "a": "Slept short",
                    "m": "",
                    "go": [
                      "F"
                    ]
                  },
                  {
                    "a": "Neither",
                    "m": "Go to the home test.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Five workdays: pulse on waking, forty minutes after breakfast, and at 17:30. Note whether your hands are warm or cold at 17:30.",
                "how": "",
                "out": [
                  {
                    "a": "Pulse climbs through the afternoon and the hands get colder",
                    "m": "Adrenaline is doing the work: fuel, caffeine or salt.",
                    "go": [
                      "A",
                      "B",
                      "C"
                    ]
                  },
                  {
                    "a": "Pulse flat, head still racing",
                    "m": "Look at your breathing and your phone.",
                    "go": [
                      "D",
                      "G"
                    ]
                  },
                  {
                    "a": "Low waking temperature with a fast waking pulse",
                    "m": "Thyroid markers.",
                    "go": [
                      "H"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Three days with food at 15:30 and no caffeine after noon.",
                "how": "",
                "out": [
                  {
                    "a": "Calmer by 17:30",
                    "m": "Fuel or caffeine. Add the afternoon coffee back to see which.",
                    "go": [
                      "A",
                      "B"
                    ]
                  },
                  {
                    "a": "No change",
                    "m": "Run the next test.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Three days with time limits on your apps and five minutes of slow breathing at the end of work.",
                "how": "",
                "out": [
                  {
                    "a": "Calmer",
                    "m": "It was your breathing or your phone. Drop one to see which.",
                    "go": [
                      "D",
                      "G"
                    ]
                  },
                  {
                    "a": "No change",
                    "m": "Take the panel and look again at sleep.",
                    "go": [
                      "F",
                      "H"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Morning cortisol; fasting glucose and fasting insulin; sodium",
                "how": "",
                "out": [
                  {
                    "a": "Insulin high with normal glucose",
                    "m": "Stress hormones are holding your blood sugar up.",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Sodium at the low end",
                    "m": "",
                    "go": [
                      "C"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3, and total cholesterol",
                "how": "",
                "out": [
                  {
                    "a": "Any of those three",
                    "m": "TSH above 1, free T3 in the lower part of its range, or cholesterol that has crept up. Any of these can point to a sluggish thyroid. Compare it with your waking temperature and take it to your doctor.",
                    "go": [
                      "H"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Blood pressure at home, on waking and at 17:30, for a week",
                "how": "Not a blood test, and worth having at the same appointment.",
                "out": [
                  {
                    "a": "Clearly higher at 17:30, or high at both",
                    "m": "Show the readings to your doctor before adding salt.",
                    "go": []
                  }
                ]
              }
            ],
            "actions": [
              [
                "15:30",
                "Eat: fruit or juice with something salty. No coffee with it.",
                "Takes away the most common reason for the adrenaline."
              ],
              [
                "End of work",
                "Five minutes at about six breaths a minute, with the exhale longer than the inhale.",
                "Lowers your heart rate before you get home."
              ],
              [
                "17:30",
                "Take your pulse and feel your hands.",
                "Day one of the home test."
              ]
            ],
            "outcome": ["17:30","Done, and it feels done","The work stays at your desk, you feel calm and regulated."],
            "pdf": "page 5, the 16:30 block and the 21:00 wind-down; Stack 07 · Sleep.",
            "call": "Ask which causes they marked. Then what they eat between lunch and dinner, coffees and the time of the last, cold hands, and whether weekends are different.",
            "opener": "Finishing work still wired stood out. Is it the same on weekends, or only workdays?"
          },
          "b": {
            "id": "02B",
            "name": "Nothing left at 20:30",
            "headline": "By 8:30PM you've got nothing left. Let's find out where it went.",
            "lead": "By the evening you have no energy left for the people at home. Part of that is physical and part of it is the mental load you're carrying. I firmly believe that many problems of chronic anger, frustration and shortness of temper are caused by underlying biological mechanisms. The most common one I see is chronically low blood sugar. It sounds really simple but sometimes we get so caught up in our lives that we forget about the simple stuff that can really help us.",
            "causes": [
              {
                "k": "A",
                "name": "Low blood sugar at the door",
                "why": "Lunch was six or seven hours ago, so the energy from it is long gone. When blood sugar drops, the adrenal glands release adrenaline and cortisol to raise it back up, and that makes us irritable. People call it being hangry and it's a real thing.",
                "tell": "there are five hours or more between your last food and getting home, and your mood lifts within half an hour of dinner.",
                "fix": [
                  "Have a light meal or a snack towards the end of your shift, in the 3-5 pm window. This helps to stabilize blood sugar and avoid hormonal fluctuations.",
                  "Move dinner earlier.",
                  "Make sure lunch and the evening snack has carbohydrates and protein. Dietary fat isn't really necessary here and can potentially slow you down."
                ]
              },
              {
                "k": "B",
                "name": "Short or broken sleep",
                "why": "Sleep deprivation causes the entire system to lag behind. Insulin signaling stalls, hormones are depleted and patience can be thin. Minor things that would otherwise be manageable become irritating and bothersome.",
                "tell": "the bad evenings come after bad nights.",
                "fix": [
                  "Work through the Sleep result first."
                ]
              },
              {
                "k": "C",
                "name": "Eating too little overall",
                "why": "When you don't eat enough for what your day demands, the body treats it as a stressor. Irritability, broken sleep and waking up hungry are all signs of it, whether you're on a diet or not. Restricting food also lowers active thyroid hormone within days.",
                "tell": "you're dieting or losing weight, you feel cold, and you think about food a lot.",
                "fix": [
                  "Eat more for two weeks, mostly earlier in the day, and compare the evenings."
                ]
              },
              {
                "k": "D",
                "name": "Gut irritation",
                "why": "This is one of those causes that often goes unnoticed, because it isn't super obvious. The gut naturally produces most of the body's serotonin. The gut releases more of it during states of irritation. Excess serotonin can lead to irritability, fatigue, anger and a whole host of other unwanted symptoms. Sometimes this is due to a leaky gut, eating certain processed foods, overeating seed oils, excess fat consumption… Diagnosing gut issues can be quite tricky because we have to audit what's causing the issue in the first place, but there are a few things we can try right away.",
                "tell": "you're bloated or gassy by the evening, and your mood follows your gut.",
                "fix": [
                  "Remove all grains from your diet, this includes wheat based products like pasta and bread (sourdough is ok in small amounts), pizza, beer",
                  "Remove all nuts and seeds, they are known gut irritants",
                  "Remove all alcohol",
                  "Drastically cut back on or completely remove any seed oils used in cooking, think cottonseed, flaxseed, sunflower, vegetable oils etc and use stable oils like coconut oil, ghee, butter, tallow instead",
                  "If the gas and bloating keep coming back after meals, try 300mg of bovine lactoferrin in an enteric-coated capsule. It binds the endotoxin that gut bacteria release and can reduce the harmful effects of pathogenic gut bacteria.",
                  "Consider using S. Boulardii, a probiotic yeast. This helps modulate the gut microbiome and prevents unwanted overgrowths of pathogenic bacteria, fungi and yeasts."
                ]
              },
              {
                "k": "E",
                "name": "Dehydration or low salt, under mineralized",
                "why": "Your body is always losing electrolytes through urination, sweat and routine biological processes. This is especially true if you consume a decent amount of caffeine throughout the day and are engaged in lots of physical activity. Missing out on proper hydration often results in headaches and a short temper. You don't need multiple liters of water. You need enough of it, with electrolytes. Water follows sodium. Without enough salt, most of what you drink passes straight through.",
                "tell": "your urine is dark by late afternoon, or you have a headache most evenings.",
                "fix": [
                  "A glass of water with a pinch of salt mid-afternoon.",
                  "Add electrolytes to your first glass of water. Mine has a small pinch of salt, 1g of potassium chloride and 500mg of magnesium malate. Sodium holds water in the blood and potassium holds it inside your cells."
                ]
              },
              {
                "k": "F",
                "name": "Hormones",
                "why": "A sluggish thyroid and low testosterone both shorten your patience. An excess of prolactin can also weaken dopamine signaling and result in sluggishness and low motivation/patience.",
                "tell": "The feeling comes with low drive, feeling cold and poor recovery.",
                "fix": [
                  "Get the blood markers in the checks below.",
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "Make sure you get in your micronutrients and cofactors to produce enough hormones and testosterone. Weekly beef liver and oysters is enough to cover everything."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "Is the short fuse there in the morning and on weekends too?",
                "how": "",
                "out": [
                  {
                    "a": "Yes",
                    "m": "It isn't the time of day.",
                    "go": [
                      "B",
                      "F"
                    ]
                  },
                  {
                    "a": "No, evenings after work",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "How long is it between your last food and walking in the door?",
                "how": "",
                "out": [
                  {
                    "a": "Five hours or more",
                    "m": "Fuel first.",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Under five",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "Once you have eaten dinner, are you yourself again within half an hour?",
                "how": "",
                "out": [
                  {
                    "a": "Yes",
                    "m": "Fuel, or too little food overall.",
                    "go": [
                      "A",
                      "C"
                    ]
                  },
                  {
                    "a": "No",
                    "m": "Sleep, your gut or hydration.",
                    "go": [
                      "B",
                      "D",
                      "E"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "One week: each evening write the time you last ate, how much you drank, hours slept the night before, whether you were bloated, and patience at 20:30 from 1 to 5.",
                "how": "",
                "out": [
                  {
                    "a": "Bad evenings line up with long gaps",
                    "m": "",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Bad evenings line up with short nights",
                    "m": "",
                    "go": [
                      "B"
                    ]
                  },
                  {
                    "a": "Bad evenings line up with bloating or gas",
                    "m": "",
                    "go": [
                      "D"
                    ]
                  },
                  {
                    "a": "Bad evenings line up with little to drink, or a headache",
                    "m": "",
                    "go": [
                      "E"
                    ]
                  },
                  {
                    "a": "No pattern",
                    "m": "Take the panel.",
                    "go": [
                      "F"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Three days with a light meal or a snack in the 3-5 pm window.",
                "how": "",
                "out": [
                  {
                    "a": "Better",
                    "m": "",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "No change",
                    "m": "Run the next test.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Three days with a glass of salted water mid-afternoon and electrolytes in your first glass of the day.",
                "how": "",
                "out": [
                  {
                    "a": "Better",
                    "m": "",
                    "go": [
                      "E"
                    ]
                  },
                  {
                    "a": "No change",
                    "m": "Run the next test.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "One week with no grains, nuts, seeds, alcohol or seed oils.",
                "how": "",
                "out": [
                  {
                    "a": "Less bloating and better evenings",
                    "m": "Add them back one at a time to find the one.",
                    "go": [
                      "D"
                    ]
                  },
                  {
                    "a": "No change",
                    "m": "Take the panel.",
                    "go": [
                      "F"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Fasting glucose, fasting insulin, HbA1c; morning cortisol",
                "how": "",
                "out": [
                  {
                    "a": "Insulin high or HbA1c creeping up",
                    "m": "Fits evening dips.",
                    "go": [
                      "A"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3; morning total and free testosterone with SHBG; prolactin; ferritin",
                "how": "",
                "out": [
                  {
                    "a": "Anything at the edge of its range",
                    "m": "One more reason for a short fuse in the evening. Take it to your doctor.",
                    "go": [
                      "F"
                    ]
                  },
                  {
                    "a": "Prolactin above the middle of its range",
                    "m": "High prolactin goes with weak dopamine signaling: low motivation and low patience. Take it to your doctor.",
                    "go": [
                      "F"
                    ]
                  }
                ]
              }
            ],
            "actions": [
              [
                "On waking",
                "Electrolytes in your first glass of water.",
                "Rules hydration in or out in three days."
              ],
              [
                "3-5 pm",
                "A light meal or a snack with carbohydrates and protein.",
                "Rules fuel in or out in three days."
              ],
              [
                "20:30",
                "Write down when you last ate, how much you drank, hours slept and your patience from 1 to 5.",
                "Day one of the home test."
              ]
            ],
            "outcome": ["20:30","Something left at dinner","You still have patience for the people at home at the end of a full day, with some to spare."],
            "pdf": "page 5, the 16:30 block and the 19:30 dinner.",
            "call": "Ask which causes they marked. Then what happens between leaving work and dinner, whether weekends differ, and who notices the change first.",
            "opener": "The evenings stood out. Is it the same at weekends, or only after work?"
          }
        }
      },
      "recovery": {
        "label": "Recovery",
        "code": "D-03",
        "area": "Protocols doc Stack 07 / 09 · Recovery, stamina",
        "results": {
          "a": {
            "id": "03A",
            "name": "Saturday on the couch",
            "headline": "Your weekends go to recovering. Let's find out what the week is costing you.",
            "lead": "You spend your weekends recovering from your week instead of pursuing your hobbies, interests and passions. Either Monday to Friday takes out more than you can give, or something keeps you flat no matter how the week goes. How do you feel on day five of a vacation? If your energy comes back, the first thing I'd look at is how you eat and sleep on workdays.",
            "causes": [
              {
                "k": "A",
                "name": "You're under-eating on workdays",
                "why": "When you skip meals, the body compensates by raising stress hormones, adrenaline and cortisol, as a survival mechanism. You can run on stress hormones for quite a while but eventually you'll start to notice diminishing returns. Typically the pressure comes off after the work week and that's when the energetic debt is the most noticeable.",
                "tell": "you skip a meal most workdays, you eat most of your food at night, and you're ravenous by Friday.",
                "fix": [
                  "Your meals don't have to be huge but make sure you get enough carbohydrates and eat at least something small every 3-4 hours to stabilize your glycogen and blood sugar. This keeps your body running on actual fuel instead of stress."
                ]
              },
              {
                "k": "B",
                "name": "Sleep debt",
                "why": "This one is simple but still worth mentioning. Any type of sleep deprivation will add up over the week and cause fatigue to accumulate.",
                "tell": "you feel the need to sleep in on the weekends and you need an alarm for the weekdays.",
                "fix": [
                  "In and out of bed at the same time every day. Ensure there aren't any bottlenecks in sleep quality itself, that points to an entirely different outcome with a much longer list of possible solutions."
                ]
              },
              {
                "k": "C",
                "name": "Sleeping in moves your body clock",
                "why": "Sleeping late on Saturday and Sunday shifts your body clock later, causing you to naturally wake up later. Monday morning causes you to feel lagged because you're forcing yourself awake with an alarm before your body is ready to start the day.",
                "tell": "you can't fall asleep on Sunday night and Monday is your worst day.",
                "fix": [
                  "Same solution as above. In and out of bed at the same time every day. Going out on the weekends is fine but try to get in bed before midnight. Ensure there aren't any bottlenecks in sleep quality itself, that points to an entirely different outcome with a much longer list of possible solutions."
                ]
              },
              {
                "k": "D",
                "name": "You're training more than you can recover from",
                "why": "The right amount of training and physical exertion offers just the right amount of load that you can recover from naturally. Training too much without adequate recovery forces your nervous system into sympathetic overdrive, paradoxically making it harder to relax and recover.",
                "tell": "you train hard four or more days per week, your lifts are flat or dropping, and your joints ache.",
                "fix": [
                  "Take a deload week. No hard exertion, only light cardio. Let your body recalibrate by itself without adding any additional load."
                ]
              },
              {
                "k": "E",
                "name": "Friday and Saturday alcohol",
                "why": "Alcohol helps you fall asleep faster but tampers with your sleep cycles, mostly in the second half of the night. The sleep feels lighter and more fragmented, and you spend the next day paying for it.",
                "tell": "the couch days come after evenings out.",
                "fix": [
                  "One weekend with zero alcohol and compare.",
                  "If you drink, finish early in the evening and with plenty of food.",
                  "Try taking GlyNAC (glycine mixed with NAC) before having some drinks. This can reduce the negative effects of alcohol."
                ]
              },
              {
                "k": "F",
                "name": "A slow metabolic rate",
                "why": "Thyroid hormone sets the rate at which every cell produces energy, and repair runs on that energy. When thyroid function is low, every tissue recovers slower. If it's low enough, even a full night of sleep doesn't restore you. Many people have subclinical or undiagnosed hypothyroidism in 2026. It's also not something that a blood test would really catch because it doesn't determine actual tissue and intracellular concentration of thyroid hormone, so I'd start with temperature.",
                "tell": "you run cold, your waking temperature is low, and your energy, sleep, appetite and drive have all dropped together.",
                "fix": [
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "On a blood test, look for TSH, ideally it would be below 1. A higher value could be an indication of a lagging thyroid.",
                  "Selenium is part of the enzymes that convert T4 into active T3. I take 200mcg every now and then, a daily dose isn't needed because the body stores it. Stay under 400mcg a day from all sources. A dozen oysters a week covers it too."
                ]
              },
              {
                "k": "G",
                "name": "Iron, vitamin D or testosterone",
                "why": "Low iron, anemia, low vitamin D and low testosterone will each give you a week you can't recover from.",
                "tell": "stairs leave you out of breath, your legs feel heavy, or your libido and morning erections are gone.",
                "fix": [
                  "Get the blood markers in the checks below.",
                  "Make sure you get in your micronutrients and cofactors to produce enough hormones and testosterone. Weekly beef liver and oysters is enough to cover everything."
                ]
              },
              {
                "k": "H",
                "name": "A lingering illness",
                "why": "Fatigue after an infection can last for months. This happens especially when we get sick but push through it instead of taking adequate actions and time to recover properly. This tends to prolong the illness and prevent our immune system from doing its job.",
                "tell": "it started after you were sick and hasn't lifted.",
                "fix": [
                  "See your doctor. A blood count and inflammation markers are where to start.",
                  "Keep your activity levels low. Get plenty of sunlight.",
                  "Try supplementing TMG (trimethylglycine) 500mg, astragalus extract 500mg, high dose vitamin C from acerola cherry powder, NACET and glutathione to help clear any oxidative stress and assist your immune system."
                ]
              },
              {
                "k": "I",
                "name": "Low mood",
                "why": "Psychological anhedonia. Nothing seems exciting. Likely due to an upstream bottleneck in energy metabolism. Could be purely psychological too based on your life circumstance, but worth auditing.",
                "tell": "you're rested and still want to do nothing, including things you used to enjoy.",
                "fix": [
                  "Certain breath work techniques can be interesting for this: fast inhalations followed by breath holds to get the energy flowing.",
                  "Low energy days are also ok. Consider booking a massage, but also just embrace boredom. Often we get the best inspiration and insight when we aren't stimulated by anything external for a long enough period of time.",
                  "Talk to a specialist or doctor if you feel it is warranted."
                ]
              },
              {
                "k": "J",
                "name": "Medication",
                "why": "Antihistamines, beta blockers, some antidepressants and some blood pressure and pain medications cause fatigue.",
                "tell": "it started with a prescription.",
                "fix": [
                  "Ask your pharmacist. Do not stop anything prescribed."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "Did this start after an illness?",
                "how": "",
                "out": [
                  {
                    "a": "Yes",
                    "m": "",
                    "go": [
                      "H"
                    ]
                  },
                  {
                    "a": "No",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "On the fifth day of a vacation, how do you feel?",
                "how": "",
                "out": [
                  {
                    "a": "Good. Energy comes back.",
                    "m": "Your week is what's costing you.",
                    "go": [
                      "A",
                      "B",
                      "D"
                    ]
                  },
                  {
                    "a": "Still flat",
                    "m": "The cause travels with you.",
                    "go": [
                      "F",
                      "G",
                      "I"
                    ]
                  }
                ]
              },
              {
                "tier": "now",
                "q": "How much longer do you sleep on weekend nights?",
                "how": "",
                "out": [
                  {
                    "a": "An hour or more",
                    "m": "",
                    "go": [
                      "B",
                      "C"
                    ]
                  },
                  {
                    "a": "About the same",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "On workdays, do you skip a meal most days? Do you train hard four or more days?",
                "how": "",
                "out": [
                  {
                    "a": "Skip meals",
                    "m": "",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Train hard",
                    "m": "",
                    "go": [
                      "D"
                    ]
                  },
                  {
                    "a": "Neither",
                    "m": "Go to the home test.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Two weeks: temperature and pulse on waking, every Wednesday and Sunday.",
                "how": "",
                "out": [
                  {
                    "a": "Sunday clearly better than Wednesday",
                    "m": "Your week is spending more than it takes in.",
                    "go": [
                      "A",
                      "B",
                      "D"
                    ]
                  },
                  {
                    "a": "Both low, both days",
                    "m": "A slow metabolic rate. Thyroid markers.",
                    "go": [
                      "F"
                    ]
                  },
                  {
                    "a": "Both ordinary",
                    "m": "Look at Friday and Saturday alcohol.",
                    "go": [
                      "E"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Two weeks: something to eat every 3 to 4 hours on workdays, and the same bed and wake times all seven days.",
                "how": "",
                "out": [
                  {
                    "a": "Saturday improves",
                    "m": "",
                    "go": [
                      "A",
                      "B",
                      "C"
                    ]
                  },
                  {
                    "a": "No change",
                    "m": "Run the deload week if you train, then the panel.",
                    "go": [
                      "D"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3, and total cholesterol",
                "how": "",
                "out": [
                  {
                    "a": "Any of those three",
                    "m": "TSH above 1, free T3 in the lower part of its range, or cholesterol that has crept up. Any of these can point to a sluggish thyroid. Compare it with your waking temperature and take it to your doctor.",
                    "go": [
                      "F"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Ferritin with transferrin saturation and a full blood count; vitamin D (25-OH); fasting glucose",
                "how": "",
                "out": [
                  {
                    "a": "Low ferritin, low saturation, low hemoglobin or low vitamin D",
                    "m": "",
                    "go": [
                      "G"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Morning total and free testosterone with SHBG",
                "how": "Draw after an ordinary night, two days clear of hard training.",
                "out": [
                  {
                    "a": "Low, or total normal with free low",
                    "m": "Repeat it before you conclude anything, then take both results to your doctor.",
                    "go": [
                      "G"
                    ]
                  }
                ]
              }
            ],
            "actions": [
              [
                "Weekdays",
                "Eat something with carbohydrates every 3 to 4 hours.",
                "The most common cause, and the cheapest to rule out."
              ],
              [
                "Saturday",
                "In and out of bed at the weekday times, then outside for thirty minutes of walking at a pace you can talk at.",
                "Keeps your body clock where it was and tests the sleeping in."
              ],
              [
                "Wednesday and Sunday",
                "Temperature and pulse on waking.",
                "The home test."
              ]
            ],
            "outcome": ["SAT","A Saturday you get to spend","You're up at the usual time with plans you keep, because the week didn't crush you."],
            "pdf": "page 4, the 15:30 recovery block; pages 2 to 5, the three meals and when they fall.",
            "call": "Ask which causes they marked. Then the vacation question, a normal Tuesday's food by the hour, Saturday's wake time and the training week.",
            "opener": "The weekends stood out. When you take a week off, does your energy come back by the end of it?"
          },
          "b": {
            "id": "03B",
            "name": "Days to bounce back from physical training",
            "headline": "It takes you days to bounce back. Let's find out what's slowing you down.",
            "lead": "It takes you days to come back from a hard session or a heavy week. Recovery is built from the right food and adequate sleep, which regulates the nervous system so that repair can occur. The body is typically in one of two states at any given time, activated/stimulated or resting/recovering. Usually, under-recovery means the body and nervous system are stuck in chronic stimulation, making it challenging to fully relax.",
            "causes": [
              {
                "k": "A",
                "name": "Food hasn't kept up with training",
                "why": "Training is a demand for energy. When your volume goes up and your food stays the same, the body covers the difference with stress hormones, and stress hormones break down your own tissue for fuel. Large calorie deficits are usually to blame, you end up breaking down the muscle you're trying to build.",
                "tell": "your training went up in the last two months and your food didn't, your weight is drifting down, and you're hungry or cold.",
                "fix": [
                  "Eat more as your volume goes up, starting with carbohydrates around the session. If you are trying to lose weight, a very small deficit will work (200-400 calories). Keep carbs high, protein medium and fat low. Carbs signal abundance to the body and enable the nervous system to relax."
                ]
              },
              {
                "k": "B",
                "name": "Training on empty",
                "why": "Hard training with nothing in the tank stacks one stress on top of another. The muscles store quite a bit of fuel in the form of glycogen, but once that is depleted then stress hormones start to rise to compensate.",
                "tell": "you train fasted, or more than three hours after your last food.",
                "fix": [
                  "Have a light meal ninety minutes before: rice or rice noodles with a lean protein and very little fat, so it leaves the stomach quickly. Wait until your insulin comes back down to avoid any reactive hypoglycemia during a heavy training session.",
                  "Sip juice with salt through the session. Working muscle takes up glucose without needing insulin, so the sugar goes into the muscle right away. Check out my workout electrolyte recipe in my daily routine pdf below."
                ]
              },
              {
                "k": "C",
                "name": "Too much volume",
                "why": "Too many sets, too much time spent in the gym. Lots of accumulated stress load.",
                "tell": "the same lifts are flat or dropping, and you're still sore going into the next session.",
                "fix": [
                  "Keep sessions short and concise. Get everything done in an hour.",
                  "A couple of sets until failure for each exercise is enough. Beyond that for the most part is diminishing returns."
                ]
              },
              {
                "k": "D",
                "name": "Short sleep",
                "why": "The adaptation from training happens while you sleep.",
                "tell": "your sleep is disrupted, short or shallow, or evening sessions keep you awake.",
                "fix": [
                  "Train earlier, before 5pm.",
                  "Try 500mg of phosphatidylserine after an evening session. In trials it reduces the rise in cortisol after physical stress."
                ]
              },
              {
                "k": "E",
                "name": "Not enough protein, or the wrong balance",
                "why": "Repair needs complete protein spread across the day. Muscle meat on its own is low in glycine, the amino acid collagen is built from, which is why I pair it with gelatin or broth.",
                "tell": "you get one protein meal a day.",
                "fix": [
                  "A complete protein at each meal: eggs, milk, meat or fish. Add gelatin or broth alongside muscle meat. Gelatin offers added metabolic and gut benefits. 2g of total protein per kg of bodyweight is enough to grow. The thing to remember is that we don't need as much protein as we think because beyond a certain point our body just wastes it and this process unnecessarily taxes the kidneys. Carbohydrates are muscle sparing, so eat more carbs."
                ]
              },
              {
                "k": "F",
                "name": "Cold plunge right after lifting",
                "why": "Cold right after strength work damps the inflammation and the signaling that tell muscle to adapt. The inflammation after training is part of how you get stronger.",
                "tell": "you plunge after heavy sessions.",
                "fix": [
                  "Use heat after training. I do 10 to 15 minutes in the sauna and skip the cold plunge on heavy days. In a human study, heat applied to muscle restored mitochondrial function. You can also cold plunge before a heavy session or on off days."
                ]
              },
              {
                "k": "G",
                "name": "Sweat and salt",
                "why": "When you sweat a lot and don't replace the sodium and potassium, you get cramps, headaches and a flat day afterwards. When sodium runs low, the body also raises adrenaline and aldosterone to compensate.",
                "tell": "you sweat heavily, cramp, or get a headache after sessions.",
                "fix": [
                  "Salt in your drink, during and after. Check out my workout electrolyte recipe in my daily routine PDF down below."
                ]
              },
              {
                "k": "H",
                "name": "Alcohol after sessions",
                "why": "Alcohol helps you fall asleep faster but tampers with your sleep cycles, mostly in the second half of the night. That's the sleep your recovery happens in.",
                "tell": "your slow weeks include post-training or weekend drinks.",
                "fix": [
                  "Two weeks with zero alcohol and compare.",
                  "If you drink, finish early in the evening and with plenty of food.",
                  "Try taking GlyNAC (glycine mixed with NAC) before having some drinks. This can reduce the negative effects of alcohol."
                ]
              },
              {
                "k": "I",
                "name": "Work stress on top",
                "why": "The body treats stress as an accumulation from every source. Training hard combined with long hours and work stress can increase the load to a point where it becomes crushing instead of productive. The key is finding the balance.",
                "tell": "your recovery slowed down when work got heavier, with training unchanged.",
                "fix": [
                  "Stress management is a balancing act. Adding in stimulus, taking it out, playing around with inputs. This is something you have to figure out through trial and error because only you understand how much your body can take."
                ]
              },
              {
                "k": "J",
                "name": "An illness you're training through",
                "why": "A low-grade infection raises your resting pulse and makes sessions feel harder than they should.",
                "tell": "your waking pulse is up and a normal session feels like a hard one, or you are obviously sick.",
                "fix": [
                  "It's generally not worth it to train while sick, the body is already under significant stress to clear an infection and the immune system is on overdrive. Training hard usually just suppresses immunity further and unnecessarily increases the load.",
                  "When I'm sick I megadose vitamin C to help recovery: 5 to 10g of acerola cherry powder a day. Immune cells use vitamin C up quickly during an infection.",
                  "I also add 500mg of TMG (trimethylglycine), 500mg of astragalus extract, NACET and glutathione to help clear any oxidative stress and assist the immune system."
                ]
              },
              {
                "k": "K",
                "name": "Iron, thyroid or testosterone",
                "why": "Low iron, a sluggish thyroid and low testosterone each slow down repair. I check these after food and training load, because under-eating on its own will lower thyroid and testosterone. Testosterone boosters are usually not that effective.",
                "tell": "heavy legs and breathlessness, feeling cold, or libido and morning erections gone.",
                "fix": [
                  "Get the blood markers in the checks below, drawn after two rest days.",
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "Make sure you get in your micronutrients and cofactors to produce enough hormones and testosterone. Weekly beef liver and oysters is enough to cover everything."
                ]
              },
              {
                "k": "L",
                "name": "Medication",
                "why": "Statins cause muscle soreness in some people, and other medications lower your tolerance for exercise.",
                "tell": "it started with a prescription.",
                "fix": [
                  "Bring it up with your doctor. Do not stop anything prescribed."
                ]
              },
              {
                "k": "M",
                "name": "An injury",
                "why": "Pain that's sharp, in a joint, or only on one side is an injury. Soreness is dull and shows up on both sides.",
                "tell": "one spot hurts, the same way, every time.",
                "fix": [
                  "Get it examined before you train through it."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "Is it soreness in the muscle on both sides, or a sharp pain in one place?",
                "how": "",
                "out": [
                  {
                    "a": "One place, sharp, or in a joint",
                    "m": "Get it examined.",
                    "go": [
                      "M"
                    ]
                  },
                  {
                    "a": "General soreness and fatigue",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "In the last eight weeks, has training gone up? Has food?",
                "how": "",
                "out": [
                  {
                    "a": "Training up, food the same",
                    "m": "",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Both the same",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "Do you train fasted, do your sessions run well past an hour, or is your sleep short or broken?",
                "how": "",
                "out": [
                  {
                    "a": "Fasted",
                    "m": "",
                    "go": [
                      "B"
                    ]
                  },
                  {
                    "a": "Long sessions, or four or more hard days",
                    "m": "",
                    "go": [
                      "C"
                    ]
                  },
                  {
                    "a": "Short or broken sleep",
                    "m": "",
                    "go": [
                      "D"
                    ]
                  },
                  {
                    "a": "None of these",
                    "m": "Go to the home test.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Waking pulse the morning after a hard session against a rest-day morning, for two weeks. Weigh yourself weekly.",
                "how": "",
                "out": [
                  {
                    "a": "Pulse stays raised two mornings or more",
                    "m": "Your sessions are bigger than your recovery.",
                    "go": [
                      "A",
                      "C",
                      "D"
                    ]
                  },
                  {
                    "a": "Weight falling",
                    "m": "",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Pulse raised on rest days too",
                    "m": "Illness, or work stress.",
                    "go": [
                      "J",
                      "I"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Two weeks: every session done in an hour, with a couple of sets to failure per exercise.",
                "how": "",
                "out": [
                  {
                    "a": "The bounce comes back",
                    "m": "It was volume. Keep the sessions short.",
                    "go": [
                      "C"
                    ]
                  },
                  {
                    "a": "Still flat after the load has dropped",
                    "m": "Training exposed another problem. Take the panel.",
                    "go": [
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Two weeks eating ninety minutes before and drinking salted juice during.",
                "how": "",
                "out": [
                  {
                    "a": "Soreness shortens",
                    "m": "",
                    "go": [
                      "A",
                      "B"
                    ]
                  },
                  {
                    "a": "No change",
                    "m": "Take the panel.",
                    "go": [
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Ferritin with transferrin saturation and a full blood count",
                "how": "",
                "out": [
                  {
                    "a": "Low",
                    "m": "Iron, more often in endurance training.",
                    "go": [
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3; fasting glucose; vitamin D (25-OH)",
                "how": "",
                "out": [
                  {
                    "a": "Free T3 low with TSH normal",
                    "m": "Often a sign of under-eating. Check cause A again before anything else.",
                    "go": [
                      "A",
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Morning total and free testosterone with SHBG and LH",
                "how": "After two rest days and an ordinary night.",
                "out": [
                  {
                    "a": "Low with LH low or normal",
                    "m": "Fits with under-recovering. Bring food and sleep back up, get your weekly beef liver and oysters in, then repeat.",
                    "go": [
                      "A",
                      "K"
                    ]
                  },
                  {
                    "a": "Low with LH high",
                    "m": "A different pattern. See your doctor.",
                    "go": [
                      "K"
                    ]
                  }
                ]
              }
            ],
            "actions": [
              [
                "90 min before",
                "Eat a light, fast meal before training.",
                "Rules out training on empty."
              ],
              [
                "During",
                "Keep the session to an hour, and sip juice with salt through it.",
                "Lowers the cost of the session without skipping it."
              ],
              [
                "Next morning",
                "Take your waking pulse.",
                "The home test."
              ]
            ],
            "outcome": ["18:00","The workout is still in you","Training goes back to being the thing you want to do, because your recovery keeps up with what you ask of it."],
            "pdf": "page 4, noon lunch to the 15:30 recovery block; Stack 06 · Workout electrolytes.",
            "call": "Ask which causes they marked. Then the training week (days, session length, sets per exercise), food before and after, weight trend, and what changed in the last two months.",
            "opener": "Recovery after training stood out. What has changed in your training or your work in the last couple of months?"
          }
        }
      },
      "fuel": {
        "label": "Fuel",
        "code": "D-04",
        "area": "Protocols doc Stack 01 / 05 · Metabolic, electrolytes",
        "results": {
          "a": {
            "id": "04A",
            "name": "The fourth coffee",
            "headline": "Your day runs on coffee. Let's find out what the coffee is covering up.",
            "lead": "You depend on caffeine to get through the day. I like caffeine, I usually have an espresso every morning with breakfast, sometimes I use caffeine powder by itself. The thing to understand is that caffeine is a powerful metabolic stimulant. It raises the rate at which your cells use energy, but it doesn't supply any of that energy. If you can't function without it, there is a bottleneck somewhere underneath and the coffee is covering it up. The situation I've seen the most with my clients is coffee consistently standing in for food and sleep.",
            "causes": [
              {
                "k": "A",
                "name": "Not enough sleep, or poor sleep",
                "why": "Adenosine builds up in the brain while you're awake and makes you sleepy, and sleep is what clears it. Caffeine works by blocking it. If you wake up every morning needing a cup just to open your eyes, sleep is the problem and the coffee is hiding it. No amount of caffeine pays that debt back.",
                "tell": "you need it to open your eyes, and you sleep longer whenever you can.",
                "fix": [
                  "In and out of bed at the same time every day.",
                  "Limit caffeine intake to before 11AM, that way it has enough time to clear out of your system when you want to sleep."
                ]
              },
              {
                "k": "B",
                "name": "Coffee before food",
                "why": "Caffeine is a metabolic stimulant, so you need enough fuel to match the increased metabolic demands. With food it works great. On an empty stomach, blood sugar drops and the body goes into survival mode, releasing adrenaline and cortisol to cover the gap.",
                "tell": "coffee comes before breakfast, you get shaky or jittery, and there's a dip an hour or two later.",
                "fix": [
                  "Food first, then coffee with it. Put sugar or milk in the cup. I have my espresso with sugar, with breakfast.",
                  "In general seek to increase overall carbohydrate consumption to meet the metabolic demands of the caffeine.",
                  "Try 400-600mg of L-theanine with your coffee, this greatly reduces the anxiety driven effects of the caffeine."
                ]
              },
              {
                "k": "C",
                "name": "Coffee in place of meals",
                "why": "Caffeine blunts your appetite for a few hours, so the cup becomes the meal. You can run on stress hormones for quite a while and feel productive doing it, but your day ends up short on actual fuel and eventually you notice the energetic debt.",
                "tell": "coffee is breakfast, or lunch slides when you've had a cup.",
                "fix": [
                  "Your meals don't have to be huge but make sure you get enough carbohydrates and eat at least something small every 3-4 hours to stabilize your glycogen and blood sugar. This keeps your body running on actual fuel instead of stress."
                ]
              },
              {
                "k": "D",
                "name": "Tolerance and withdrawal",
                "why": "The human body is very intelligent at adapting to whatever situation presents itself. Caffeine partly functions by blocking adenosine receptors in your brain, which is what keeps you awake. When you have increasing amounts of caffeine every day, the body creates more of these receptors to compensate and restore homeostasis.",
                "tell": "without it you have a headache and brain fog by late morning, and each cup works for less time than it used to.",
                "fix": [
                  "Don't stop caffeine, work with it. Stick to the same amount daily, about 200-400mg."
                ]
              },
              {
                "k": "E",
                "name": "Late caffeine, poor sleep, more caffeine",
                "why": "Caffeine can take a while to metabolize in some people, so a coffee after noon can still be in your system at midnight. You might fall asleep without any trouble, but you get less deep sleep while it's there. Then the tired morning asks for more coffee, and the loop feeds itself.",
                "tell": "you have caffeine after noon.",
                "fix": [
                  "No caffeine after noon for a couple of weeks.",
                  "Try 400-600mg of L-theanine, this greatly reduces the anxiety driven effects of the caffeine and allows the brain to enter a slower wave state for sleep."
                ]
              },
              {
                "k": "F",
                "name": "Slow clearance",
                "why": "The liver is what clears caffeine. Some people clear it slower than others. When the liver is under heavy load, it takes longer to clear. During my earlier days of fixing my metabolism, even 50mg of caffeine was enough to overstimulate me.",
                "tell": "one cup lasts you all day, a small amount makes you jittery, or coffee has started to bother you when it didn't before.",
                "fix": [
                  "Have less, and have it earlier.",
                  "Ask for liver enzymes on your next blood test to rule out liver function.",
                  "When my liver has extra work to do I add 50-100mg of niacinamide (a form of vitamin B3). The liver builds NAD from it, which it needs to process alcohol, fat and lactate."
                ]
              },
              {
                "k": "G",
                "name": "The lunch dip",
                "why": "A big lunch followed by sitting down gives you a wall sixty to ninety minutes later. It's worse after a fatty lunch, because glucose and fat compete to be burned, and fat slows down how fast the meal leaves your stomach.",
                "tell": "the cup you need the most is the one after lunch.",
                "fix": [
                  "Keep lunch light and low in fat: rice or rice noodles with a lean protein. Save most of your fat for dinner.",
                  "Walk for twenty minutes after the meal. Walking muscle takes up glucose without needing insulin, so blood sugar peaks lower and comes back down sooner."
                ]
              },
              {
                "k": "H",
                "name": "Blood sugar handling",
                "why": "When insulin runs high, you get sleepy after heavy meals and reach for caffeine. The body keeps glucose in range by producing more and more insulin. If insulin overshoots, it can cause reactive hypoglycemia, where too much glucose gets cleared from the blood too fast, causing a dramatic drop in blood sugar and thus the fatigue that comes with it.",
                "tell": "you're sleepy after eating, and your waist has grown.",
                "fix": [
                  "Fasting insulin and HbA1c next to fasting glucose on your next blood test.",
                  "Walk for twenty minutes after the meal. Walking muscle takes up glucose without needing insulin, so blood sugar peaks lower and comes back down sooner.",
                  "Try 250mg of benfotiamine (a form of vitamin B1) and a B complex with breakfast. I take these every day, along with 5g of taurine. B1 is an essential cofactor in glucose metabolism, it turns on the entire complex that powers mitochondrial function. Taurine has a ton of benefits but mainly it helps us hold onto more glycogen and improve insulin sensitivity."
                ]
              },
              {
                "k": "I",
                "name": "A slow metabolic rate",
                "why": "Caffeine and thyroid hormone both raise your metabolic rate. If you're leaning hard on one, the other may be low. Many people have subclinical or undiagnosed hypothyroidism in 2026. It's also not something that a blood test would really catch because it doesn't determine actual tissue and intracellular concentration of thyroid hormone, so I'd start with temperature.",
                "tell": "you run cold, your waking temperature is low, and you're tired even with coffee.",
                "fix": [
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "On a blood test, look for TSH, ideally it would be below 1. A higher value could be an indication of a lagging thyroid.",
                  "Selenium is part of the enzymes that convert T4 into active T3. I take 200mcg every now and then, a daily dose isn't needed because the body stores it. Stay under 400mcg a day from all sources. A dozen oysters a week covers it too."
                ]
              },
              {
                "k": "J",
                "name": "Low iron or anemia",
                "why": "Iron carries oxygen in the blood. When less oxygen reaches your tissues, you get a kind of fatigue that stimulants cannot fix. Hemoglobin on its own won't show it early, so I ask for ferritin on a blood test.",
                "tell": "stairs leave you out of breath or you look pale.",
                "fix": [
                  "Ferritin with transferrin saturation and a full blood count. Avoid taking iron supplements.",
                  "If ferritin comes back low, try 300mg of bovine lactoferrin, an iron-binding protein from milk. Pick an enteric-coated capsule so stomach acid doesn't break it down. This will help liberate some of the body's stored iron reserves."
                ]
              },
              {
                "k": "K",
                "name": "Dehydration or low salt",
                "why": "For a lot of people, coffee is the only fluid consumed until lunch. We lose water all night through breath and skin, so the body wakes up short to begin with. Not only that, caffeine itself is a diuretic and causes us to lose even more water. Salt follows water, so naturally our electrolytes get depleted as well. You don't need multiple liters of water. You need enough of it, with electrolytes.",
                "tell": "you have a headache by mid-morning and dark urine.",
                "fix": [
                  "Have your first glass of water before the first cup.",
                  "Add electrolytes to your first glass of water. Mine has a small pinch of salt, 1g of potassium chloride and 500mg of magnesium malate. Sodium holds water in the blood and potassium holds it inside your cells."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "How many hours did you sleep last night, and did it restore you?",
                "how": "",
                "out": [
                  {
                    "a": "Under seven, or unrefreshing",
                    "m": "Sleep comes first.",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Seven or more and rested",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "What comes first in your morning, coffee or food?",
                "how": "",
                "out": [
                  {
                    "a": "Coffee",
                    "m": "",
                    "go": [
                      "B",
                      "C"
                    ]
                  },
                  {
                    "a": "Food",
                    "m": "Go on.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "now",
                "q": "When is your last cup, and which cup do you need most?",
                "how": "",
                "out": [
                  {
                    "a": "Last cup after noon",
                    "m": "",
                    "go": [
                      "E"
                    ]
                  },
                  {
                    "a": "The one after lunch",
                    "m": "",
                    "go": [
                      "G",
                      "H"
                    ]
                  },
                  {
                    "a": "The first",
                    "m": "",
                    "go": [
                      "A",
                      "D"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Two mornings. Day one: pulse, then your usual coffee on an empty stomach, pulse again after thirty minutes. Day two: the same with coffee after breakfast.",
                "how": "",
                "out": [
                  {
                    "a": "A clear jump on the empty-stomach day, little on the other",
                    "m": "The lift you feel is adrenaline.",
                    "go": [
                      "B"
                    ]
                  },
                  {
                    "a": "A jump on both days, lasting hours",
                    "m": "Slow clearance.",
                    "go": [
                      "F"
                    ]
                  },
                  {
                    "a": "Little change on either",
                    "m": "Tolerance. Go to the next test.",
                    "go": [
                      "D"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "One day at half your usual caffeine.",
                "how": "Pick a day that does not matter.",
                "out": [
                  {
                    "a": "Headache and fog by noon",
                    "m": "Tolerance. Stick to the same amount every day, about 200-400mg.",
                    "go": [
                      "D"
                    ]
                  },
                  {
                    "a": "Fine",
                    "m": "Caffeine isn't what's holding you up. Look at sleep and food.",
                    "go": [
                      "A",
                      "C"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Five mornings: temperature and pulse before breakfast and forty minutes after.",
                "how": "",
                "out": [
                  {
                    "a": "Both rise after eating",
                    "m": "Normal. Food is doing its job.",
                    "go": []
                  },
                  {
                    "a": "Either falls after eating",
                    "m": "Stress hormones were holding you up before the meal.",
                    "go": [
                      "C",
                      "I"
                    ]
                  },
                  {
                    "a": "Temperature under about 36.6 °C (98 °F) throughout",
                    "m": "Thyroid markers.",
                    "go": [
                      "I"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Fasting glucose, fasting insulin, HbA1c",
                "how": "",
                "out": [
                  {
                    "a": "Insulin high or HbA1c creeping up",
                    "m": "",
                    "go": [
                      "H"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Ferritin with transferrin saturation and a full blood count; liver enzymes (ALT, AST, GGT)",
                "how": "",
                "out": [
                  {
                    "a": "Low ferritin or hemoglobin",
                    "m": "",
                    "go": [
                      "J"
                    ]
                  },
                  {
                    "a": "Raised liver enzymes",
                    "m": "Fits slow clearance. Take it to your doctor.",
                    "go": [
                      "F"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3, and total cholesterol",
                "how": "",
                "out": [
                  {
                    "a": "Any of those three",
                    "m": "TSH above 1, free T3 in the lower part of its range, or cholesterol that has crept up. Any of these can point to a sluggish thyroid. Compare it with your waking temperature and take it to your doctor.",
                    "go": [
                      "I"
                    ]
                  }
                ]
              }
            ],
            "actions": [
              [
                "06:30",
                "A glass of water with electrolytes, then breakfast, then coffee with it.",
                "Tests coffee-before-food and dehydration on day one."
              ],
              [
                "Noon",
                "Last caffeine, with lunch.",
                "Protects tonight's sleep, which is the most common thing coffee covers up."
              ],
              [
                "After lunch",
                "Twenty minutes on foot before you sit down.",
                "Tests the lunch dip."
              ]
            ],
            "outcome": ["14:00","No wall","Two o'clock is just another hour, and the four o'clock meeting gets the same person the nine o'clock one did."],
            "pdf": "page 2, breakfast and the espresso; Stack 02 · Metabolic mastery, where the caffeine entry explains the pairing with food.",
            "call": "Ask which causes they marked. Then first coffee against first food, cups by 15:00, hours slept, and what a day without any is like.",
            "opener": "The caffeine stood out. Which cup of the day could you least do without?"
          },
          "b": {
            "id": "04B",
            "name": "Meals skipped and grabbed",
            "headline": "Your meals and water are hit and miss. Let's find out why, and what it's costing you.",
            "lead": "Let me start off by saying the human body is really good at keeping itself alive under less than ideal circumstances. Yes, our ancestors probably missed tons of meals and did not live a consistent, routine driven life and they survived. That's the key word though, survived.\n\nFrom a biochemical standpoint, a consistent supply of steady glucose is the body's preferred fuel source. It can run on fatty acids as well but at a lower capacity, that method creates less units of ATP and does not produce CO2, which are both present in glucose metabolism. The body also produces glucose itself when it is not supplied externally by breaking down lean tissue and converting it in the liver. That's how much the body likes glucose.\n\nWhen we skip meals, blood sugar drops and the body mobilizes stress hormones like adrenaline and cortisol to mobilize glucose from tissue, which is inherently net negative for energy availability, longevity, cognition, etc pretty much every aspect of our existence takes a small hit.\n\nThe liver converts less T4 into T3, the active thyroid hormone. This is a survival mechanism and it's the same for everyone. The body thinks that resources are scarce and responds by down regulating metabolic output and thus energy production. You can run on stress hormones for quite a while and feel productive doing it, which is why it's easy to miss.",
            "causes": [
              {
                "k": "A",
                "name": "No appetite in the morning",
                "why": "If stress hormones ran high overnight, they shut your appetite down when you wake up. This usually comes back to a dinner that was too light or too low in carbohydrates, so the liver ran out of glycogen partway through the night. A very large, late dinner can do the same thing.",
                "tell": "breakfast makes you feel slightly sick and your first real hunger is after noon.",
                "fix": [
                  "Start small and liquid for breakfast: milk, juice, fruit, something salty.",
                  "Make dinner the larger meal: potatoes or rice, protein, salt. Add in most of your dietary fats during this window to help slow absorption for overnight energy storage.",
                  "Gradually work toward increasing caloric intake during the earlier hours of the day then dinner doesn't need to be as large, it can be relatively consistent with earlier meals."
                ]
              },
              {
                "k": "B",
                "name": "No slot for it",
                "why": "If you spend your entire day working and don't make time for food, you'll end up eating whatever is nearby, or nothing at all. It sounds really simple but sometimes we get so caught up in our lives that we forget about the basics that often have the most profound impact. It's honestly so worth it to spend 20 minutes cooking something basic with good ingredients or sometimes ordering food in, but the key is creating a dedicated block for it.",
                "tell": "you'd eat if the food was right in front of you.",
                "fix": [
                  "Put lunch in the calendar as a fixed entry and prepare it the night before.",
                  "Have similar daily rotations of food for every meal to eliminate the decision fatigue of deciding what to eat every day. For breakfast I usually do a rice porridge with gelatin, skim milk, salt, sugar and cinnamon. For lunch, a lean protein with carb, like rice/rice noodles/potatoes with lean beef, chicken or fish. For dinner, pretty much the same but with added fat like butter, egg yolks etc."
                ]
              },
              {
                "k": "C",
                "name": "Coffee stands in for the meal",
                "why": "Caffeine blunts your appetite for a few hours, so the cup becomes the meal. It's also a metabolic stimulant, so it raises the demand for fuel at the same moment it hides your hunger.",
                "tell": "you notice at 15:00 that you've had three coffees and no food.",
                "fix": [
                  "Never coffee before something to eat. Put sugar or milk in the cup."
                ]
              },
              {
                "k": "D",
                "name": "Skipping on purpose",
                "why": "Intermittent fasting and low-carb diets are trendy but they don't actually deliver long term performance and results. The body reads a missing meal as scarcity and slows your metabolism down to compensate. Think of it this way, if your metabolism was turned way up without fuel, you would be very stressed and likely crash out soon after. This mechanism is well understood with active thyroid hormone. The liver limits conversion of T4 to T3, the active form.",
                "tell": "you fast or restrict on purpose, and since you started you're colder, sleeping worse, or flatter in training.",
                "fix": [
                  "Do not fast or go low carb.",
                  "If you are trying to lose weight, a very small deficit will work (200-400 calories). Keep carbs high, protein medium and fat low. Carbs signal abundance to the body and enable the nervous system to relax."
                ]
              },
              {
                "k": "E",
                "name": "What you grab is mostly sugar with fat, or mostly nothing",
                "why": "A pastry and a coffee is decent, but we can do better. Protein with no carbohydrates has its own problem: protein raises insulin, and with no carbohydrates coming in, blood sugar drops.",
                "tell": "your energy lifts for an hour after eating and then drops below where it started.",
                "fix": [
                  "Carbohydrates and protein together every time, salted.",
                  "Keep it low in fat during the day. Dietary fat isn't really necessary here and can potentially slow you down. Save most of it for dinner."
                ]
              },
              {
                "k": "F",
                "name": "Water without salt",
                "why": "Most conventional advice tells you to drink multiple liters of water per day. This is bad advice and will most definitely interfere with digestion. You don't need to drink nearly as much liquid as you think.",
                "tell": "you drink a lot, your urine is clear and frequent, and you're still thirsty or getting headaches.",
                "fix": [
                  "Add electrolytes to your first glass of water. Mine has a small pinch of salt, 1g of potassium chloride and 500mg of magnesium malate. Sodium holds water in the blood and potassium holds it inside your cells.",
                  "I also add about 3g of potassium chloride to lunch and to dinner. The insulin from a high-carbohydrate meal moves potassium into cells along with glucose. Skip this one if you have kidney problems or take blood pressure medication."
                ]
              },
              {
                "k": "G",
                "name": "Not drinking enough",
                "why": "Mild dehydration feels like fatigue and a headache. Your body is always losing electrolytes through urination, sweat and routine biological processes, more so if you have a decent amount of caffeine through the day. You don't need multiple liters of water. You need enough of it, with electrolytes.",
                "tell": "your urine is dark by the afternoon and you rarely feel thirsty until the evening.",
                "fix": [
                  "A glass when you wake up and one with each meal. Do most of your drinking before late afternoon.",
                  "Add electrolytes to your first glass of water. Mine has a small pinch of salt, 1g of potassium chloride and 500mg of magnesium malate. Sodium holds water in the blood and potassium holds it inside your cells."
                ]
              },
              {
                "k": "H",
                "name": "Your gut makes eating unappealing",
                "why": "If meals are followed by reflux, bloating or nausea, you program yourself to treat it as a chore and put it off. Diagnosing gut issues can be quite tricky because we have to audit what's causing the issue in the first place, but there are a few things we can try right away.",
                "tell": "you feel uncomfortable after meals.",
                "fix": [
                  "Note which foods and what times.",
                  "For one week remove the usual gut irritants: grains (pasta, bread, pizza, beer; sourdough is ok in small amounts), nuts and seeds, alcohol and seed oils. Cook with stable fats like coconut oil, ghee, butter or tallow instead.",
                  "If the gas and bloating keep coming back after meals, try 300mg of bovine lactoferrin in an enteric-coated capsule. It binds the endotoxin that gut bacteria release and can reduce the harmful effects of pathogenic gut bacteria.",
                  "Consider using S. Boulardii, a probiotic yeast. This helps modulate the gut microbiome and prevents unwanted overgrowths of pathogenic bacteria, fungi and yeasts.",
                  "If your stomach feels irritated, try 150mg of zinc carnosine. It clings to the stomach lining, where zinc is needed for cell turnover.",
                  "If fatty meals sit heavily, try 300mg of TUDCA, a bile acid that promotes bile flow.",
                  "Symptoms that don't go away, or any bleeding, weight loss or pain at night, need a doctor."
                ]
              },
              {
                "k": "I",
                "name": "Medication",
                "why": "ADHD medication, weight-loss injections, metformin and some antidepressants reduce appetite.",
                "tell": "your appetite changed with a prescription.",
                "fix": [
                  "Bring it up with your prescriber and eat by the clock in the meantime. Do not stop anything prescribed."
                ]
              },
              {
                "k": "J",
                "name": "A sluggish thyroid",
                "why": "Low thyroid function lowers your appetite and slows down the gut. Many people have subclinical or undiagnosed hypothyroidism in 2026. It's also not something that a blood test would really catch because it doesn't determine actual tissue and intracellular concentration of thyroid hormone, so I'd start with temperature.",
                "tell": "you have little appetite, constipation, and you feel cold.",
                "fix": [
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "On a blood test, look for TSH, ideally it would be below 1. A higher value could be an indication of a lagging thyroid.",
                  "Selenium is part of the enzymes that convert T4 into active T3. I take 200mcg every now and then, a daily dose isn't needed because the body stores it. Stay under 400mcg a day from all sources. A dozen oysters a week covers it too."
                ]
              },
              {
                "k": "K",
                "name": "Low mood",
                "why": "Appetite is one of the first things to go when nothing seems exciting. It could be purely psychological based on your life circumstance, but it's often an upstream bottleneck in energy metabolism, and eating less makes that worse.",
                "tell": "you've had little interest in food for weeks, and little interest in much else.",
                "fix": [
                  "Eat by the clock in the meantime, small and often.",
                  "Certain breath work techniques can be interesting for this: fast inhalations followed by breath holds to get the energy flowing.",
                  "Low energy days are also ok. Consider booking a massage, but also just embrace boredom. Often we get the best inspiration and insight when we aren't stimulated by anything external for a long enough period of time.",
                  "Talk to a specialist or doctor if you feel it is warranted."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "Think of the last meal you missed. Why was it missed?",
                "how": "",
                "out": [
                  {
                    "a": "Not hungry",
                    "m": "",
                    "go": [
                      "A",
                      "C",
                      "I",
                      "J"
                    ]
                  },
                  {
                    "a": "No time, nothing there",
                    "m": "",
                    "go": [
                      "B"
                    ]
                  },
                  {
                    "a": "On purpose",
                    "m": "",
                    "go": [
                      "D"
                    ]
                  },
                  {
                    "a": "Eating makes me feel worse",
                    "m": "",
                    "go": [
                      "H"
                    ]
                  }
                ]
              },
              {
                "tier": "now",
                "q": "If not hungry: had you had coffee, or are you on medication?",
                "how": "",
                "out": [
                  {
                    "a": "Coffee",
                    "m": "",
                    "go": [
                      "C"
                    ]
                  },
                  {
                    "a": "Medication",
                    "m": "",
                    "go": [
                      "I"
                    ]
                  },
                  {
                    "a": "None; just never hungry early",
                    "m": "",
                    "go": [
                      "A",
                      "J",
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "now",
                "q": "How much plain water do you drink, and what color is your urine by mid-afternoon?",
                "how": "",
                "out": [
                  {
                    "a": "A lot; clear, and often",
                    "m": "",
                    "go": [
                      "F"
                    ]
                  },
                  {
                    "a": "Little; dark",
                    "m": "",
                    "go": [
                      "G"
                    ]
                  },
                  {
                    "a": "Pale yellow",
                    "m": "Water isn't the issue.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Three days: write down everything you eat and drink with the time.",
                "how": "",
                "out": [
                  {
                    "a": "Gaps of five hours or more in the day",
                    "m": "The gaps are what's costing you, whatever the reason.",
                    "go": [
                      "B"
                    ]
                  },
                  {
                    "a": "First food after noon",
                    "m": "",
                    "go": [
                      "A",
                      "C"
                    ]
                  },
                  {
                    "a": "Regular times, small or sugary portions",
                    "m": "",
                    "go": [
                      "E"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Five mornings: temperature and pulse before breakfast and forty minutes after.",
                "how": "",
                "out": [
                  {
                    "a": "Both rise after eating",
                    "m": "Normal.",
                    "go": []
                  },
                  {
                    "a": "Either falls after eating",
                    "m": "Stress hormones were holding you up before the meal.",
                    "go": [
                      "A",
                      "D"
                    ]
                  },
                  {
                    "a": "Temperature under about 36.6 °C (98 °F) throughout",
                    "m": "Thyroid markers.",
                    "go": [
                      "J"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Two weeks: something to eat every 3 to 4 hours. Score your energy at 14:30 from 1 to 5 each day.",
                "how": "",
                "out": [
                  {
                    "a": "The 14:30 score climbs",
                    "m": "The gaps were the cause.",
                    "go": [
                      "B"
                    ]
                  },
                  {
                    "a": "No change",
                    "m": "Take the panel.",
                    "go": [
                      "J"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Sodium and potassium; ferritin with transferrin saturation",
                "how": "",
                "out": [
                  {
                    "a": "Sodium at the low end",
                    "m": "",
                    "go": [
                      "F"
                    ]
                  },
                  {
                    "a": "Low ferritin",
                    "m": "Often follows months of eating little. Take it to your doctor.",
                    "go": [
                      "D"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3, and total cholesterol",
                "how": "",
                "out": [
                  {
                    "a": "Any of those three",
                    "m": "TSH above 1, free T3 in the lower part of its range, or cholesterol that has crept up. Any of these can point to a sluggish thyroid. Compare it with your waking temperature and take it to your doctor.",
                    "go": [
                      "J"
                    ]
                  }
                ]
              }
            ],
            "actions": [
              [
                "06:30",
                "Electrolytes in your first glass of water, before anything else.",
                "You wake up a few hundred milliliters short, and sodium holds the water in."
              ],
              [
                "Within 90 min of waking",
                "Eat something with carbohydrates and protein, however small.",
                "Ends the overnight fast before stress hormones have to."
              ],
              [
                "Noon",
                "Lunch at a fixed time, in the calendar, then a twenty-minute walk.",
                "The fixed lunch is the meal that prevents the 14:30 wall."
              ]
            ],
            "outcome": ["14:00","No wall","Lunch happened, the afternoon is flat and even, and you get to dinner hungry in the normal way."],
            "pdf": "pages 2 and 4, breakfast and the noon lunch; Stack 01 · Morning electrolytes.",
            "call": "Ask which causes they marked. Then have them walk through yesterday's food and drink by the clock, and ask why each gap happened.",
            "opener": "Meals stood out. The last time you skipped one, was it no time, no appetite, or on purpose?"
          }
        }
      },
      "focus": {
        "label": "Focus",
        "code": "D-05",
        "area": "Protocols doc Stack 10 · Cognition",
        "results": {
          "a": {
            "id": "05A",
            "name": "Minutes, then drift",
            "headline": "Your focus only lasts a few minutes. Let's find out what's breaking it.",
            "lead": "You can hold deep focus for a few minutes before you drift. In my experience attention breaks down for reasons of supply (fuel, sleep, light, micronutrients), reasons of setting (your phone, the time of day, the task) and, for some people, wiring. Can you still hold an hour on something you enjoy? If you can't, the first thing I'd look at is fuel. Seems very basic but the brain runs primarily on glucose. It doesn't store any of it, so it must be supplied from food, or the body will make it.",
            "causes": [
              {
                "k": "A",
                "name": "Fuel runs short mid-task",
                "why": "The brain runs on glucose: about 120 g a day, a fifth of the body's energy at rest. It keeps almost no reserve, so it needs a continuous supply. When the supply dips, the body goes into survival mode and adrenaline props it up. Adrenaline puts you in scanning mode: checking, switching tabs, reaching for the phone.",
                "tell": "your focus is better after eating and worst late in the morning, and your hands are cold at the desk.",
                "fix": [
                  "Carbohydrates and protein before the work starts, and have your coffee with the meal.",
                  "Fruit or juice with a pinch of salt at the first sign of drifting.",
                  "Try 250mg of benfotiamine (a form of vitamin B1) and a B complex with breakfast. I take these every day, along with 5g of taurine. B1 is an essential cofactor in glucose metabolism, it turns on the entire complex that powers mitochondrial function. Taurine has a ton of benefits but mainly it helps us hold onto more glycogen and improve insulin sensitivity."
                ]
              },
              {
                "k": "B",
                "name": "Short or poor sleep",
                "why": "Sleep deprivation causes the entire system to lag behind, and sustained attention is the first thing to go.",
                "tell": "your focus tracks how you slept last night.",
                "fix": [
                  "In and out of bed at the same time every day.",
                  "Work through the Sleep result first."
                ]
              },
              {
                "k": "C",
                "name": "The phone and the inbox",
                "why": "It can take a while to get into a flow state of deep focus and every distraction costs you bandwidth. As a high functioning person, it's a really good idea to relentlessly audit your intake of external stimuli.",
                "tell": "your phone is on the desk with notifications on, and you focus well on a plane.",
                "fix": [
                  "Phone in another room, inbox closed, one ninety-minute block.",
                  "Add time limits to your apps in the phone's settings. If you keep skipping them just delete the apps completely. You're honestly not missing as much as you think."
                ]
              },
              {
                "k": "D",
                "name": "The wrong hours",
                "why": "The three to four hours after breakfast are the best of the day for concentration. Sleep has cleared adenosine, cortisol is near its daily peak, and the caffeine from breakfast is at its highest. I typically give that window to my most focused work and stop around noon.",
                "tell": "your mornings are spent checking emails and you attempt deep focus tasks after lunch.",
                "fix": [
                  "Hardest task right after breakfast.",
                  "Try 500mg of rhodiola rosea with breakfast. This compound is known to help performance under stressful conditions.",
                  "For deep work I sometimes add 240mg of ginkgo biloba and a choline source (CDP-choline or alpha-GPC) with breakfast. Ginkgo increases blood flow in the small vessels of the brain, and choline is what the brain makes acetylcholine from, the neurotransmitter of attention and memory. I keep this to a minimum, because when glucose metabolism works properly the brain already has an abundance of energy. The choline is mostly to correct a deficiency."
                ]
              },
              {
                "k": "E",
                "name": "The task isn't defined",
                "why": "Your attention can sway a lot more easily when you don't have a clearly defined task at hand to accomplish.",
                "tell": "you drift at the start of vague tasks and you're fine once you're inside a clear one.",
                "fix": [
                  "Be very clear on what you are working on before you start. Set an intention and don't deviate from it."
                ]
              },
              {
                "k": "F",
                "name": "Caffeine at the wrong time",
                "why": "Caffeine is a metabolic stimulant, so you need enough fuel to match the increased metabolic demands. Caffeine on an empty stomach causes blood sugar drops and the body releases adrenaline to cover the gap. This will definitely keep you alert but can cause overstimulation and a scattered brain.",
                "tell": "you're alert but you can't stay focused on one thing.",
                "fix": [
                  "No caffeine after 11AM.",
                  "Put sugar or milk in the cup. I have my espresso with sugar, with breakfast.",
                  "Try 400-600mg of L-theanine with your coffee, this greatly reduces the anxiety driven effects of the caffeine."
                ]
              },
              {
                "k": "G",
                "name": "Harsh light, sitting still and cold",
                "why": "Our biology runs on light. Bright natural light reaching the retina supports dopamine production. Office lighting tends to be cold and harsh. Consistent movement keeps blood flowing to the brain. Sitting for too long also worsens blood flow and breathing due to posture degradation over time. All of these factors have a direct contribution to your energy production and ability to focus.",
                "tell": "you work better by a window, standing, or after a walk.",
                "fix": [
                  "Get outside within an hour of waking, for at least 15 minutes, before any screen. Get bursts of sunlight throughout the day as well in 10 minute blocks. Go for walks.",
                  "Make sure your workspace has a lot of natural light coming in, ideally not from harsh fluorescent ceiling lights.",
                  "Use a standing desk with a soft cushion under the feet to protect the knees. Standing encourages more blood flow over sitting. I personally use a standing desk along with a walking pad, so I never sit while I work and also get my steps in without even having to think about it.",
                  "15-30 minutes of low intensity cardio before you eat breakfast, at a pace where you can still hold a conversation. It raises blood flow to the brain and primes attention for the hours that follow."
                ]
              },
              {
                "k": "H",
                "name": "Short-form video",
                "why": "Consuming hours of ten-second clips trains your attention to expect something new every few seconds. This fragments your psyche and hijacks your focus.",
                "tell": "you can't read a page of a book without reaching for your phone.",
                "fix": [
                  "Avoid any social media consumption for at least the first half of the day when focus is at highest capacity.",
                  "Add time limits to your apps in the phone's settings. If you keep skipping them just delete the apps completely. You're honestly not missing as much as you think."
                ]
              },
              {
                "k": "I",
                "name": "A heavy, fatty lunch",
                "why": "Glucose and fat compete to be burned in the mitochondria (the Randle cycle). When a fatty lunch raises triglycerides in the blood, cells burn less glucose, and the brain depends on glucose more than any other organ. This is a super common cause of energy tanking, especially in the afternoon.",
                "tell": "the fog comes after a large or fried lunch.",
                "fix": [
                  "Keep lunch light and low in fat: rice or rice noodles with a lean protein. Save most of your fat for dinner.",
                  "Walk for twenty minutes after the meal. Walking muscle takes up glucose without needing insulin, so blood sugar peaks lower and comes back down sooner."
                ]
              },
              {
                "k": "J",
                "name": "A sluggish thyroid",
                "why": "Low thyroid function slows down nerve conduction. Reaction time, memory and perception all slow down with it. Many people have subclinical or undiagnosed hypothyroidism in 2026. It's also not something that a blood test would really catch because it doesn't determine actual tissue and intracellular concentration of thyroid hormone, so I'd start with temperature.",
                "tell": "your recall and reactions feel slow, and you run cold.",
                "fix": [
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "On a blood test, look for TSH, ideally it would be below 1. A higher value could be an indication of a lagging thyroid.",
                  "Selenium is part of the enzymes that convert T4 into active T3. I take 200mcg every now and then, a daily dose isn't needed because the body stores it. Stay under 400mcg a day from all sources. A dozen oysters a week covers it too."
                ]
              },
              {
                "k": "K",
                "name": "Iron, B12 or vitamin D",
                "why": "Being low in any of these is a known cause of poor concentration. In my experience a bottleneck in micronutrients and minerals is behind more brain fog than people expect.",
                "tell": "the poor focus comes with breathlessness, pale skin, tingling in the hands or feet, or low mood in winter.",
                "fix": [
                  "Get the blood markers in the checks below.",
                  "Make sure you get in your micronutrients and cofactors. Weekly beef liver and oysters is enough to cover everything: about 100g of liver for B2, B12 and folate, and a dozen oysters for zinc and selenium.",
                  "Get sun on your skin most days. That is where most of your vitamin D comes from. Supplement 10k IU/day if you live in a low sun environment. Can also consider using a Sperti sun lamp in the morning, this is another way to get in vitamin D."
                ]
              },
              {
                "k": "L",
                "name": "Medication, alcohol, cannabis",
                "why": "Sedating antihistamines, sleep aids, last night's drinks and regular cannabis all dull your attention. Antihistamines like Benadryl in particular are notorious for next day grogginess due to their anti-cholinergic activity.",
                "tell": "the fog tracks with something you take.",
                "fix": [
                  "If you drink, finish early in the evening and with plenty of food.",
                  "Try taking GlyNAC (glycine mixed with NAC) before having some drinks. This can reduce the negative effects of alcohol.",
                  "Use antihistamines very sparingly."
                ]
              },
              {
                "k": "M",
                "name": "Low mood or anxiety",
                "why": "Both narrow your attention. It could be purely psychological based on your life circumstance, but it's often an upstream bottleneck in energy metabolism, so it's worth auditing.",
                "tell": "the poor focus showed up with a change in mood.",
                "fix": [
                  "Certain breath work techniques can be interesting for this: fast inhalations followed by breath holds to get the energy flowing.",
                  "Low energy days are also ok. Consider booking a massage, but also just embrace boredom. Often we get the best inspiration and insight when we aren't stimulated by anything external for a long enough period of time.",
                  "Talk to a specialist or doctor if you feel it is warranted."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "Can you hold an hour on something you enjoy: a film, a game, a book?",
                "how": "",
                "out": [
                  {
                    "a": "Yes",
                    "m": "Your attention works. It's the setting or the task.",
                    "go": [
                      "C",
                      "D",
                      "E"
                    ]
                  },
                  {
                    "a": "No",
                    "m": "Supply is short.",
                    "go": [
                      "A",
                      "B",
                      "J",
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "now",
                "q": "During deep work, where is your phone, and had you eaten?",
                "how": "",
                "out": [
                  {
                    "a": "On the desk",
                    "m": "",
                    "go": [
                      "C"
                    ]
                  },
                  {
                    "a": "Not eaten",
                    "m": "",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Away, and fed",
                    "m": "Go to the home test.",
                    "go": []
                  }
                ]
              },
              {
                "tier": "home",
                "q": "One week: start a timer when you begin deep work and stop it the first time you switch away.",
                "how": "Vary one thing per day: fed or unfed, phone near or away, morning or afternoon.",
                "out": [
                  {
                    "a": "Longer on fed mornings",
                    "m": "",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Longer with the phone in another room",
                    "m": "",
                    "go": [
                      "C"
                    ]
                  },
                  {
                    "a": "Longer before lunch than after",
                    "m": "",
                    "go": [
                      "D",
                      "I"
                    ]
                  },
                  {
                    "a": "Short whatever you change",
                    "m": "Supply. Run the next test and take the panel.",
                    "go": [
                      "B",
                      "J",
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Five mornings: temperature and pulse on waking and forty minutes after breakfast.",
                "how": "",
                "out": [
                  {
                    "a": "Temperature under about 36.6 °C (98 °F), slow pulse",
                    "m": "Thyroid markers.",
                    "go": [
                      "J"
                    ]
                  },
                  {
                    "a": "Fast waking pulse that settles after eating",
                    "m": "Stress hormones carried you through the night. Look at fuel and sleep.",
                    "go": [
                      "A",
                      "B"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3, and total cholesterol",
                "how": "",
                "out": [
                  {
                    "a": "Any of those three",
                    "m": "TSH above 1, free T3 in the lower part of its range, or cholesterol that has crept up. Any of these can point to a sluggish thyroid. Compare it with your waking temperature and take it to your doctor.",
                    "go": [
                      "J"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Ferritin with transferrin saturation; vitamin B12; vitamin D (25-OH)",
                "how": "",
                "out": [
                  {
                    "a": "Any of them low",
                    "m": "Correct it with your doctor, and get the weekly beef liver and oysters in.",
                    "go": [
                      "K"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Fasting glucose and fasting insulin",
                "how": "",
                "out": [
                  {
                    "a": "Insulin high",
                    "m": "",
                    "go": [
                      "A"
                    ]
                  }
                ]
              }
            ],
            "actions": [
              [
                "Breakfast",
                "Carbohydrates and protein before work starts, coffee with the meal.",
                "Rules fuel in or out."
              ],
              [
                "After breakfast",
                "One ninety-minute block on the hardest task, phone in another room, in a room with natural light.",
                "Rules the setting in or out."
              ],
              [
                "During",
                "Start a timer. Stop it at the first switch.",
                "Day one of the home test."
              ]
            ],
            "outcome": ["10:00","Ninety minutes gone and you didn't notice","The hard thing is finished before most people have cleared their inbox."],
            "pdf": "page 3, the 08:30 deep work block; Stack 02 · Metabolic mastery; Stack 05 · Focus.",
            "call": "Ask which causes they marked. Then the enjoy-for-an-hour question, what the first two hours of the workday go to, and whether they eat before them.",
            "opener": "Focus stood out. Can you still lose an hour in something you enjoy, or is it gone there too?"
          },
          "b": {
            "id": "05B",
            "name": "Postponing the hard tasks",
            "headline": "You keep pushing the hard call to tomorrow. Let's find out what's in the way.",
            "lead": "Procrastination. The hard call or task keeps getting moved to tomorrow. The anticipation of having to do the thing feels like a giant mountain to climb. I firmly believe that a lot of what gets called a discipline problem is caused by underlying biological mechanisms. Low dopamine and norepinephrine in the brain regions involved with executive function. But that's usually just downstream of a more fundamental energy production bottleneck.",
            "causes": [
              {
                "k": "A",
                "name": "Demanding too much in the afternoon",
                "why": "Cortisol heavily dictates arousal. It follows a natural rhythm where it peaks in the morning, reaches the lowest point in the afternoon, then creeps back up towards nighttime. Trying to accomplish these hard tasks during the low cortisol time window of your day is like trying to swim against a current.",
                "tell": "almost everything you put off, you put off after 14:00.",
                "fix": [
                  "All the hard stuff should be addressed right when you start your day. Energy and executive function will be the highest."
                ]
              },
              {
                "k": "B",
                "name": "Too little natural light or too much artificial light",
                "why": "Our biology runs on light. Morning sunlight tells our body the day has started, which dictates our cortisol rhythm, testosterone output and dopamine signaling. Conversely, office lighting tends to be too bright and harsh, leading to long-term health problems.",
                "tell": "you're indoors from morning to evening or spend most of your time under bright fluorescent lighting.",
                "fix": [
                  "Get outside within an hour of waking, for at least 15 minutes and watch the sunrise. The millions of photosensitive neurons behind your eyes will thank you.",
                  "Work in a room with lots of natural light coming in.",
                  "Get in the sun at regular intervals throughout the day to keep fueling your light rhythm."
                ]
              },
              {
                "k": "C",
                "name": "Not enough protein at breakfast",
                "why": "Dopamine is made from tyrosine, an amino acid that comes from protein. A breakfast of only coffee and a pastry gives the body very little to build it from.",
                "tell": "breakfast is toast, a pastry or just coffee, or nothing at all.",
                "fix": [
                  "Eggs, milk or meat with your carbohydrates. My go to breakfast is rice porridge with gelatin and skim milk."
                ]
              },
              {
                "k": "D",
                "name": "Months of pressure with no way out",
                "why": "When stress goes on for months and nothing you do relieves it, the body lowers dopamine production and thyroid hormone. In animal research this is called learned helplessness: the animal stops trying because it stopped being effective. The body treats stress as an accumulation from every source, so the load can reach a point where it becomes crushing instead of productive.",
                "tell": "you've been under load for months, effort stopped paying off, and you avoid things because the last attempts failed.",
                "fix": [
                  "One small task a day that you can finish and that visibly counts.",
                  "Spend time with other people. Isolation makes it worse.",
                  "Reduce the load where you can. Stress management is a balancing act and only you understand how much your body can take.",
                  "Try 500mg of rhodiola rosea with breakfast. This compound is known to help performance under stressful conditions."
                ]
              },
              {
                "k": "E",
                "name": "Too many open possibilities",
                "why": "Many half-made decisions take up lots of space in your head. Perhaps you've got lots of projects on the go that are started but then they get put on hold for the next new thing. Being adaptive and competitive is important and also don't lose sight of why you started something in the first place.",
                "tell": "there's a long list of unfinished projects.",
                "fix": [
                  "Be very clear on why you're working on something. For me, my north star is that I want to help as many people as possible get their energy back and turn into the person they know they can become."
                ]
              },
              {
                "k": "F",
                "name": "Short sleep",
                "why": "Sleep deprivation causes the entire system to lag behind. After a short night, everything that takes effort costs more.",
                "tell": "the sliding is worse after bad nights.",
                "fix": [
                  "In and out of bed at the same time every day.",
                  "Work through the Sleep result first."
                ]
              },
              {
                "k": "G",
                "name": "Eating too little",
                "why": "When you don't eat enough for what your day demands, the body treats it as a stressor and slows your metabolism down to match. Slower metabolism means less energy is being produced and less neurotransmitters being created. I completely understand why many people decide to restrict food and it's mostly because they notice a decline in energy when they eat, but that's a sign of a degraded metabolism. We're here to make sure your metabolism is firing on all cylinders.",
                "tell": "you're dieting or fasting and you've been less decisive since.",
                "fix": [
                  "Eat consistently. Every 3-4 hours with enough carbohydrates to keep blood sugar stable.",
                  "If you are trying to lose weight, a very small deficit will work (200-400 calories). Keep carbs high, protein medium and fat low. Carbs signal abundance to the body and enable the nervous system to relax."
                ]
              },
              {
                "k": "H",
                "name": "A sluggish thyroid",
                "why": "Making dopamine also takes thyroid hormone. Many people have subclinical or undiagnosed hypothyroidism in 2026. It's also not something that a blood test would really catch because it doesn't determine actual tissue and intracellular concentration of thyroid hormone, so I'd start with temperature.",
                "tell": "low drive, with feeling cold and slow.",
                "fix": [
                  "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
                  "On a blood test, look for TSH, ideally it would be below 1. A higher value could be an indication of a lagging thyroid.",
                  "Selenium is part of the enzymes that convert T4 into active T3. I take 200mcg every now and then, a daily dose isn't needed because the body stores it. Stay under 400mcg a day from all sources. A dozen oysters a week covers it too."
                ]
              },
              {
                "k": "I",
                "name": "Prolactin high, or testosterone low",
                "why": "Dopamine and prolactin have a direct inverse relationship. High prolactin drives down dopamine. Low dopamine drives up prolactin. We all understand that low dopamine results in sluggishness and low motivation. Low testosterone goes with low drive across the board.",
                "tell": "your drive is down everywhere: training, sex, hobbies.",
                "fix": [
                  "Prolactin and morning testosterone on your next blood test. Get the prolactin drawn when you're calm, and not after sex or hard exercise.",
                  "Make sure you get in your micronutrients and cofactors to produce enough hormones and testosterone. Weekly beef liver and oysters is enough to cover everything.",
                  "On the weeks I can't get oysters I take a sucrosomial zinc capsule (8.4mg). This form of zinc bypasses the body's absorption limitations of regular zinc."
                ]
              },
              {
                "k": "J",
                "name": "Medication",
                "why": "Some antidepressants blunt drive. This can be especially true with SSRI medications.",
                "tell": "the sliding started after a prescription.",
                "fix": [
                  "Bring it up with your prescriber. Do not stop anything prescribed."
                ]
              },
              {
                "k": "K",
                "name": "Alcohol or cannabis most days",
                "why": "Both flatten your motivation the following day. Alcohol also tampers with your sleep cycles, mostly in the second half of the night, and after a short night everything that takes effort costs more.",
                "tell": "most of your evenings include one of them.",
                "fix": [
                  "You aren't missing anything, stop using both of them. The return on investment is very low for these compounds.",
                  "Try taking GlyNAC (glycine mixed with NAC) before having some drinks. This can reduce the negative effects of alcohol."
                ]
              },
              {
                "k": "L",
                "name": "Low mood",
                "why": "When nothing seems exciting, the hard task is just the most visible case. It could be purely psychological based on your life circumstance, but it's often an upstream bottleneck in energy metabolism, so it's worth auditing.",
                "tell": "the flatness covers things you used to want to do.",
                "fix": [
                  "Certain breath work techniques can be interesting for this: fast inhalations followed by breath holds to get the energy flowing.",
                  "Low energy days are also ok. Consider booking a massage, but also just embrace boredom. Often we get the best inspiration and insight when we aren't stimulated by anything external for a long enough period of time.",
                  "Talk to a specialist or doctor if you feel it is warranted."
                ]
              }
            ],
            "tree": [
              {
                "tier": "now",
                "q": "Is drive down outside work as well: training, sex, hobbies?",
                "how": "",
                "out": [
                  {
                    "a": "Yes, everywhere",
                    "m": "",
                    "go": [
                      "D",
                      "H",
                      "I",
                      "L"
                    ]
                  },
                  {
                    "a": "Only at work",
                    "m": "",
                    "go": [
                      "A",
                      "D",
                      "E"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "One week: write down each hard task you put off and the time of day you put it off.",
                "how": "",
                "out": [
                  {
                    "a": "Nearly all after 14:00",
                    "m": "",
                    "go": [
                      "A"
                    ]
                  },
                  {
                    "a": "Spread through the day",
                    "m": "It isn't timing.",
                    "go": [
                      "D",
                      "E"
                    ]
                  }
                ]
              },
              {
                "tier": "home",
                "q": "Five workdays: daylight before any screen, protein at breakfast, the hard task at the start of the day.",
                "how": "",
                "out": [
                  {
                    "a": "Done on four days of five",
                    "m": "Light, protein or timing. Drop one at a time to see which.",
                    "go": [
                      "A",
                      "B",
                      "C"
                    ]
                  },
                  {
                    "a": "Still sliding",
                    "m": "It's the load, or too many projects left open.",
                    "go": [
                      "D",
                      "E"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Prolactin",
                "how": "Morning, rested, not after sex or hard exercise.",
                "out": [
                  {
                    "a": "Raised",
                    "m": "Repeat it when you're calm. If it's still raised, see your doctor.",
                    "go": [
                      "I"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "TSH with free T4 and free T3, and total cholesterol",
                "how": "",
                "out": [
                  {
                    "a": "Any of those three",
                    "m": "TSH above 1, free T3 in the lower part of its range, or cholesterol that has crept up. Any of these can point to a sluggish thyroid. Compare it with your waking temperature and take it to your doctor.",
                    "go": [
                      "H"
                    ]
                  }
                ]
              },
              {
                "tier": "panel",
                "q": "Morning total and free testosterone with SHBG; vitamin D (25-OH); ferritin",
                "how": "",
                "out": [
                  {
                    "a": "Low testosterone, or total normal with free low",
                    "m": "Bring food and sleep back up, get your weekly beef liver and oysters in, then repeat it before you conclude anything.",
                    "go": [
                      "G",
                      "I"
                    ]
                  },
                  {
                    "a": "Low vitamin D or ferritin",
                    "m": "Correct with your doctor and retest.",
                    "go": [
                      "L"
                    ]
                  }
                ]
              }
            ],
            "actions": [
              [
                "On waking",
                "Fifteen minutes outside before any screen.",
                "Tests light."
              ],
              [
                "Breakfast",
                "Eggs, milk or meat with your carbohydrates.",
                "Tests protein."
              ],
              [
                "Start of the workday",
                "The hard task before anything else.",
                "Tests timing."
              ]
            ],
            "outcome": ["14:00","The hard call happened this morning","The afternoon is calls, admin and easy work, by design."],
            "pdf": "page 2, the 06:30 wake-up; pages 3 and 5, how the day is split between the 08:30 and 16:30 blocks; Stack 05 · Focus.",
            "call": "Ask which causes they marked. Then what they are putting off and for how long, whether drive is down outside work, and daylight before noon.",
            "opener": "What is the one thing you have been putting off longest?"
          }
        }
      }
    },
    /* Every driver at 75 or more. If the average of the two energy questions (Q02, Q03) is under 75: "flat". Otherwise: "ok". */
    inRange: {
      "flat": {
        "driftLabel": "Outside the five drivers",
        "area": "Bloodwork first",
        "id": "06A",
        "name": "In range, still flat",
        "headline": "Your habits are dialed in but your energy is still flat.",
        "lead": "You're on top of your sleep, food, training and recovering. You feel like you've tried everything. That rules out most of the usual advice. Maybe you got a blood test and were told your labs are normal, but doctors will only flag certain markers if you are actively dying. There isn't really much focus on optimization. In my experience, unexplained energy loss points to thyroid function, or to a nuanced bottleneck in micronutrients and minerals.",
        "causes": [
          {
            "k": "A",
            "name": "Thyroid conversion",
            "why": "The thyroid gland makes mostly T4. About 80% of T3, the active hormone, is made elsewhere in the body. A standard panel only reports TSH, which can sit in range while T3 is low. And a blood test only shows what's in the blood, it doesn't determine actual tissue and intracellular concentration of thyroid hormone. That's why temperature readings give a better picture. Many people have subclinical or undiagnosed hypothyroidism in 2026.",
            "tell": "you run cold, your waking temperature is low, and your cholesterol has crept up.",
            "fix": [
              "Ask for free T4 and free T3 next to TSH, and read total cholesterol beside them.",
              "Conduct a basal temperature test. Hold a basal thermometer snugly in your armpit for 10 minutes right after you wake up. Repeat for 3-5 mornings and average out the readings. Normal range is 97.8–98.2°F (36.6–36.8°C), anything below that could be a hypothyroidism indicator. Also, try testing temperature after breakfast. If it drops since the waking temp, that's another potential signal of low thyroid activity. In optimal conditions temp should rise after a meal.",
              "On a blood test, look for TSH, ideally it would be below 1. A higher value could be an indication of a lagging thyroid.",
              "Selenium is part of the enzymes that convert T4 into active T3. I take 200mcg every now and then, a daily dose isn't needed because the body stores it. Stay under 400mcg a day from all sources. A dozen oysters a week covers it too."
            ]
          },
          {
            "k": "B",
            "name": "Iron, low or high",
            "why": "Iron carries oxygen in the blood, so low iron limits how much oxygen reaches your tissues. Too much iron is its own problem. Hemoglobin on its own won't show you either one early.",
            "tell": "you're out of breath on stairs, with heavy legs or restless legs at night. Or there is a family history of iron overload.",
            "fix": [
              "Ferritin with transferrin saturation and a full blood count. Avoid taking iron supplements.",
              "If ferritin comes back low, try 300mg of bovine lactoferrin, an iron-binding protein from milk. Pick an enteric-coated capsule so stomach acid doesn't break it down. This will help liberate some of the body's stored iron reserves."
            ]
          },
          {
            "k": "C",
            "name": "Low B vitamins",
            "why": "Human metabolism relies heavily on B vitamins. The liver stores them and utilizes them for critical biological processes. If we aren't getting enough of them from food, metabolism will stall and we won't be feeling our best.",
            "tell": "you're pale, short of breath, with tingling hands or feet or a sore tongue.",
            "fix": [
              "About 100g of beef liver a week covers full spectrum B vitamins. No other food has a more complete nutritional profile. As a bonus liver offers plenty of copper and vitamin A, which are also crucial for metabolism to function optimally."
            ]
          },
          {
            "k": "D",
            "name": "Blood sugar handling",
            "why": "If you are insulin resistant, blood sugar handling will be impaired. After a carb heavy meal, blood sugar can fall too slow because of an overshoot in insulin, resulting in reactive hypoglycemia. This causes you to become fatigued, shaky and sleepy.",
            "tell": "you're sleepy after meals and your waist is growing.",
            "fix": [
              "Walk for twenty minutes after the meal. Walking muscle takes up glucose without needing insulin, so blood sugar peaks lower and comes back down sooner.",
              "Try 250mg of benfotiamine, a form of vitamin B1 along with 5g of taurine. B1 is an essential cofactor in glucose metabolism, it turns on the entire complex that powers mitochondrial function. Taurine has a ton of benefits but mainly it helps us hold onto more glycogen and improve insulin sensitivity."
            ]
          },
          {
            "k": "E",
            "name": "Sex hormones",
            "why": "Total testosterone can come back normal while the free testosterone, the part your body can use, is low. That happens when SHBG, the protein that binds testosterone, is high. Estrogen could be out of range as well. Too little or too high produce their own unique negative effects. Prolactin is another one worth looking at, as it runs inversely to dopamine. High prolactin means low dopamine.",
            "tell": "low libido, fewer morning erections, slow recovery.",
            "fix": [
              "SHBG, free testosterone, estradiol, LH, FSH and prolactin next to total testosterone on a blood test.",
              "Make sure you get in your micronutrients and cofactors to produce enough hormones and testosterone. Weekly beef liver and oysters is enough to cover micronutrients. Magnesium, zinc, vitamin D, vitamin K2 are also essential."
            ]
          },
          {
            "k": "F",
            "name": "Low vitamin D",
            "why": "It usually isn't on a standard blood panel unless you ask for it. Vitamin D is essentially a steroid hormone, without it you will not feel good.",
            "tell": "you feel worse during the winter, you get little sun, and your muscles ache.",
            "fix": [
              "25-OH vitamin D on a blood test.",
              "Get sun on your skin most days. That is where most of your vitamin D comes from. Supplement 10k IU/day if you live in a low sun environment. Can also consider using a Sperti sun lamp in the morning, this is another way to get in vitamin D."
            ]
          },
          {
            "k": "G",
            "name": "Minerals",
            "why": "Magnesium is the mineral we burn through the most during stress and is responsible for tons of enzymatic reactions in the body. Many people are deficient without realizing it. Selenium & molybdenum are cofactors in energy production and thyroid function. Selenium is part of the enzymes that turn T4 inactive thyroid hormone into T3, the active kind your cells actually use. Zinc is essential for hormone production. You can have every habit dialed in and still run short without proper mineral repletion.",
            "tell": "you rarely eat liver, oysters or other shellfish, you sweat a lot, or you get cramps and muscle twitches.",
            "fix": [
              "Make sure you get in your micronutrients and cofactors. Weekly beef liver and oysters is enough to cover certain micros: about 100g of liver for the copper, and a dozen oysters for zinc and selenium. Oysters are better than supplementing zinc directly because the zinc in oysters is bound to a peptide that greatly enhances absorption.",
              "Magnesium is the one I take every day: 500mg of magnesium malate in the morning and 500mg of magnesium glycinate before bed. Other great forms are taurinate and sucrosomial. You can't take too much, only too little.",
              "On the weeks I can't get oysters I take a sucrosomial zinc capsule (8.4mg). This form of zinc bypasses the body's absorption limitations of regular zinc.",
              "Boron is a great trace mineral to supplement, it lowers SHBG and supports how the body handles calcium."
            ]
          },
          {
            "k": "H",
            "name": "A sleep disorder you don't know about",
            "why": "People with sleep apnea often rate their own sleep as fine. The airway narrows or closes during sleep, oxygen drops, and the brain pulls you out of deep sleep just enough to restart breathing. It can happen dozens of times an hour and you won't remember any of it.",
            "tell": "you snore, wake up with a dry mouth, or doze off during the day.",
            "fix": [
              "Record one night of audio on your phone to see if you snore.",
              "If you're snoring with pauses, that warrants a sleep study."
            ]
          },
          {
            "k": "I",
            "name": "Medication",
            "why": "Antihistamines, beta blockers, some antidepressants and some blood pressure and pain medications cause fatigue.",
            "tell": "the flatness started with a prescription or a dose change.",
            "fix": [
              "Ask your pharmacist. Do not stop anything prescribed."
            ]
          },
          {
            "k": "J",
            "name": "Infection or its aftermath",
            "why": "Fatigue after an infection can last for months. This happens especially when we get sick but push through it instead of taking adequate actions and time to recover properly. This tends to prolong the illness and prevent our immune system from doing its job.",
            "tell": "it started after you were sick and hasn't lifted.",
            "fix": [
              "Keep your activity levels low. Get plenty of sunlight.",
              "Try supplementing TMG (trimethylglycine) 500mg, astragalus extract 500mg, high dose vitamin C from acerola cherry powder, NACET and glutathione to help clear any oxidative stress and assist your immune system."
            ]
          },
          {
            "k": "K",
            "name": "Low mood",
            "why": "Psychological anhedonia. Nothing seems exciting, while your habits stay intact. Likely due to an upstream bottleneck in energy metabolism. Could be purely psychological too based on your life circumstance, but worth auditing.",
            "tell": "the things you used to look forward to feel flat too.",
            "fix": [
              "Certain breath work techniques can be interesting for this: fast inhalations followed by breath holds to get the energy flowing.",
              "Low energy days are also ok. Consider booking a massage, but also just embrace boredom. Often we get the best inspiration and insight when we aren't stimulated by anything external for a long enough period of time.",
              "Talk to a specialist or doctor if you feel it is warranted."
            ]
          }
        ],
        "tree": [
          {
            "tier": "now",
            "q": "When did it start?",
            "how": "",
            "out": [
              {
                "a": "After an illness",
                "m": "",
                "go": [
                  "J"
                ]
              },
              {
                "a": "With a medication or dose change",
                "m": "",
                "go": [
                  "I"
                ]
              },
              {
                "a": "Gradually, no clear start",
                "m": "Go on.",
                "go": []
              }
            ]
          },
          {
            "tier": "now",
            "q": "Do you snore, or doze off during the day?",
            "how": "",
            "out": [
              {
                "a": "Yes",
                "m": "",
                "go": [
                  "H"
                ]
              },
              {
                "a": "No",
                "m": "Go on.",
                "go": []
              }
            ]
          },
          {
            "tier": "now",
            "q": "Do you eat beef liver, oysters or other shellfish most weeks?",
            "how": "",
            "out": [
              {
                "a": "No",
                "m": "Start there. It costs one meal a week.",
                "go": [
                  "C",
                  "G"
                ]
              },
              {
                "a": "Yes",
                "m": "Go on.",
                "go": []
              }
            ]
          },
          {
            "tier": "now",
            "q": "Do you have your last blood report?",
            "how": "",
            "out": [
              {
                "a": "Yes",
                "m": "Check it against the table below. Most people find that half of the right column was never tested.",
                "go": []
              },
              {
                "a": "No, or never had one",
                "m": "Ask for the full list on the next draw.",
                "go": []
              }
            ]
          },
          {
            "tier": "home",
            "q": "Fourteen mornings: temperature and pulse on waking, forty minutes after breakfast, and mid-afternoon.",
            "how": "",
            "out": [
              {
                "a": "Waking temperature under about 36.6 °C (98 °F) most days",
                "m": "Thyroid markers first.",
                "go": [
                  "A"
                ]
              },
              {
                "a": "Fast waking pulse that settles after eating",
                "m": "Blood sugar handling.",
                "go": [
                  "D"
                ]
              },
              {
                "a": "All ordinary",
                "m": "The panel decides.",
                "go": []
              }
            ]
          },
          {
            "tier": "panel",
            "q": "TSH, free T4, free T3, total cholesterol",
            "how": "",
            "out": [
              {
                "a": "Any of those three",
                "m": "TSH above 1, free T3 in the lower part of its range, or cholesterol that has crept up. Any of these can point to a sluggish thyroid. Compare it with your waking temperature and take it to your doctor.",
                "go": [
                  "A"
                ]
              }
            ]
          },
          {
            "tier": "panel",
            "q": "Ferritin with transferrin saturation, full blood count",
            "how": "",
            "out": [
              {
                "a": "Low ferritin, saturation or hemoglobin",
                "m": "",
                "go": [
                  "B"
                ]
              },
              {
                "a": "Ferritin and saturation both high",
                "m": "Iron overload is a question for your doctor.",
                "go": [
                  "B"
                ]
              }
            ]
          },
          {
            "tier": "panel",
            "q": "Total testosterone, SHBG, free testosterone, estradiol, LH, FSH, prolactin",
            "how": "",
            "out": [
              {
                "a": "Free low with total normal, estradiol out of range, or prolactin raised",
                "m": "Repeat before concluding.",
                "go": [
                  "E"
                ]
              }
            ]
          },
          {
            "tier": "panel",
            "q": "Vitamin D (25-OH); morning cortisol",
            "how": "",
            "out": [
              {
                "a": "Vitamin D low",
                "m": "",
                "go": [
                  "F"
                ]
              }
            ]
          },
          {
            "tier": "panel",
            "q": "All of it comes back mid-range",
            "how": "",
            "out": [
              {
                "a": "",
                "m": "Look again at B vitamins and minerals, which the panel doesn't cover, then at sleep you can't observe and mood.",
                "go": [
                  "C",
                  "G",
                  "H",
                  "K"
                ]
              }
            ]
          }
        ],
        "actions": [
          [
            "14 mornings",
            "Temperature and pulse on waking, forty minutes after breakfast, and mid-afternoon. Write them down.",
            "It's the cheapest picture of your metabolic rate there is, and it makes any blood result easier to read."
          ],
          [
            "This week",
            "Find your last blood report and tick off what it includes against the table. Put beef liver and oysters on the shopping list.",
            "Most people learn that half of the list was never tested, and the liver and oysters cover what no panel looks at."
          ],
          [
            "At the draw",
            "Morning, fasted, after an ordinary night, two days clear of hard training, not while ill. Stop biotin three days before.",
            "Each of these moves the numbers. Biotin, in most hair and nail supplements, distorts thyroid and hormone results."
          ]
        ],
        "measureTable": true,
        "outcome": ["06:10","Up before the alarm","On the same habits you already have. The difference is that they finally pay off."],
        "pdf": "the whole day is there to compare against yours. If they already match, the PDF will not be the answer either, and the panel is.",
        "call": "The strongest lead for the call. Ask what was on the last panel and when, and ask them to bring it. Bloodwork first.",
        "opener": "Your habits read in range and the energy doesn't, which usually means the answer is in the bloodwork. When was your last panel, and do you still have the report?"
      },
      "ok": {
        "driftLabel": "None",
        "area": "Baseline panel",
        "id": "06B",
        "name": "In range",
        "headline": "Your reading is in range. Let's keep it there.",
        "lead": "Going by your answers, sleep, stress, recovery, fuel and focus all sit in the optimal band. Your energy is stable. At this point there isn't much to fix, but there is always room for optimization.",
        "causes": [],
        "tree": [],
        "actions": [
          [
            "06:30",
            "Keep the wake time and the morning light.",
            "These two hold the timing of the rest of your day in place."
          ],
          [
            "This month",
            "Get a full panel while you feel good, using the table below, and file it.",
            "You can only take a personal baseline while things are working."
          ],
          [
            "Once a quarter",
            "Take this reading again.",
            "Energy slides slowly, one busy quarter at a time. A number every three months catches it early."
          ]
        ],
        "measureTable": true,
        "outcome": ["","This, kept","The same reading in five years."],
        "pdf": "read it as a comparison with another day that works. Take what is useful.",
        "call": "Low intent. If they book, the call is about a baseline panel and what they want more of.",
        "opener": "Everything read in range. What made you take it?"
      }
    },
    /* The panel table: shown on 06A and 06B, and under every result for Plateaued leads. */
    panelTable: {
      title: "What a standard panel leaves out",
      head: ["Standard panel reports", "Ask to add"],
      rows: [
        ["TSH", "Free T4, free T3, reverse T3"],
        ["Total testosterone", "SHBG, free testosterone, LH, FSH, prolactin"],
        ["Hemoglobin", "Ferritin with transferrin saturation"],
        ["Fasting glucose", "Fasting insulin, HbA1c"],
        ["Total cholesterol, read for heart risk", "The same number read beside thyroid: it rises when thyroid function is low"],
        ["Usually nothing", "Vitamin D (25-OH), morning cortisol"]
      ]
    },

    /* Stage: from the last two questions (unchanged rule). The line sits under the three actions. */
    stages: {
      starting:  { label: "Starting",  line: "You haven't tried much yet, and that makes this cheap to figure out. The checks above cost nothing. I'd work through them for two weeks before buying anything.", angle: "Basics first. Light, food, sleep, stress." },
      guessing:  { label: "Guessing",  line: "You have a shelf full of supplements and no way of telling which ones are working. Run the home test above for a week before you add anything. Then stop every supplement you can't give a reason for (nothing prescribed) and run it again.", angle: "Audit what they take. Bloodwork to show what's working." },
      plateaued: { label: "Plateaued", line: "You've done the basics and you've been told your labs are normal. Find the report. The panel checks above and the table under them list what a standard panel leaves out, and that's usually where I find the cause of flat energy on a normal panel.", angle: "Advanced. Bloodwork-led, optimal ranges, targeted work." }
    },

    results: {
      "code": "CAL-01 · ENERGY READING",
      "hello": "{name}, your reading.",
      "energyKey": "ENERGY",
      "driversCode": "FIG. 01 · DRIVERS",
      "driversTitle": "Five drivers",
      "driversNote": "Green band is optimal",
      "driftCode": "CAL-02 · PRIMARY DRIFT",
      "alsoOut": "Also under the band: {list}.",
      "causesCode": "CAL-03 · WHAT COULD BE DRIVING IT",
      "causesIntro": "Read the list, mark the ones that sound like you, then work through each check below.",
      "tellLabel": "Likely if",
      "fixLabel": "Try",
      "treeCode": "CAL-04 · FIND OUT WHICH",
      "treeTitle": [
        "Work through",
        "the checks."
      ],
      "tiers": {
        "now": [
          "Answer now",
          "Two minutes"
        ],
        "home": [
          "Test at home",
          "One to two weeks"
        ],
        "panel": [
          "On your next panel",
          "Ask for these"
        ]
      },
      "redFlags": "These need a doctor this week: chest pain, breathlessness at rest, fainting, weight loss you didn't plan, blood in the stool, a fever that has lasted more than a week, or a low mood with thoughts of harming yourself.",
      "actionsCode": "CAL-05 · TOMORROW",
      "actionsTitle": [
        "Three things for tomorrow,",
        "whichever it is."
      ],
      "actionsNote": "What I'd do before knowing the cause",
      "outcomeCode": "WHAT IN RANGE LOOKS LIKE",
      "recapCode": "CAL-06 · YOUR READING",
      "recapBody": "This is your starting number. Work through the checks for two weeks, take the reading again, and see what moved.",
      "recapBodyOk": "This is your number today. I'd take the reading again in three months and compare.",
      "pdfLead": "In the routine PDF:",
      "closeCode": "CAL-07 · THE CALL",
      "closeTitle": [
        "Take the",
        "next step."
      ],
      "closeBody": "Let me paint you a picture of what it's like to work with ET at CalibreX.",
      "guarantee": "On the Six-Month Calibration your energy is tracked from a starting baseline. If your energy after day 30 isn't above it, the protocol is rebuilt and a month is added at no extra cost.",
      "bookButton": "Book the 15-minute call",
      "bookNote": "Fifteen minutes",
      "retake": "Retake",
      "copy": "Copy my reading",
      "causesCopy": "Causes I was shown"
    },

    footer: "Information on this page is for educational purposes only and does not constitute medical advice. Self-reported reading, not a diagnosis. Consult your healthcare provider for personalised medical guidance.",
    /* Added on the results screen only (Etienne's open point 1, suggested wording). */
    footerResults: "If you have diabetes, high blood pressure or kidney disease, talk to your doctor before changing sugar or salt."
  },

  /* ---------- The offer: shown inside the call block on the results page, above the calendar.
     Price is not shown on purpose (Etienne: $10k, save it for the call). Testimonial and photo used with permission. ---------- */
  offer: {
    code: "CAL-07 · THE PROGRAM",
    title: ["The Six-Month", "Calibration."],
    lead: "What the call is about. If it's a fit, this is what we build together.",
    items: [
      ["Built around you", "A protocol based on your history and the goal you set."],
      ["Basics first", "Nutrition, training, light exposure, sleep and habits. These come before anything else."],
      ["Then targeted work", "Supplementation and more advanced tools, only when your situation calls for them."],
      ["Measured", "Bloodwork and other tests as needed."],
      ["Adjusted weekly", "The protocol changes every week, based on your progress and the data we collect."],
      ["Direct access", "Text me any time, with a reply within 24 hours. Short check-in calls when you need them."]
    ],
    length: "6 months",
    guaranteeTitle: "The Calibration Guarantee · Day 30",
    proofCode: "FROM A CLIENT",
    proof: [
      {
        name: "Stefan Albert",
        role: "Client",
        photo: "assets/client-stefan.webp",
        quote: "The process of working with ET has been great and easy. He really takes the time to communicate so that we can address bottlenecks. My concentration, energy and motivation have gotten better. I feel much better than I used to. Lots of trial and error, but every time we try new things it keeps getting better. The 1 on 1 support has been really life changing. The human touch makes a massive difference: having access to him, communicating changes and getting very fast feedback."
      }
    ],
    faqCode: "BEFORE YOU BOOK",
    faq: [
      ["What happens on the 15-minute call?", "We go through your reading together and get to know each other. I tell you whether the Six-Month Calibration is the right fit, and you decide."],
      ["Why would this work when everything else I've tried hasn't?", "Most conventional advice fails to address the nuance in your situation. This program meets you where you're at and works with you to systematically address every controllable aspect of your biology. We collect your history, understand your goal, begins with the basics then continuously adapt every week based on your progress and the data we collect along the way. If something isn't moving, we change it."],
      ["What results should I expect, and how soon?", "Real change takes a considerable amount of time and consistency to bear fruits. You'll start to notice some baseline energy improvements after the first 30 days. From there, you'll notice changes in phases throughout the program, depending on how we structure it. I don't make any guarantees because the process looks slightly different for everyone. You might see results from adding in a specific supplement whereas for someone else it doesn't do much."],
      ["What do I get, and what does it cost all-in?", "Six months one on one: a protocol built based on your history, unique to you. You record data (what you are taking, how you are feeling, etc) as the protocol progresses. We use this data in combination with your bloodwork and other tests to modify the protocol in real time and give you the best possible results. Unlimited text access with a reply within 24 hours. Book check-in calls when you need them. I go through the full investment on the call."],
      ["What happens if it doesn't work?", "If you don't notice any noticeable change in your energy baseline after the first 30 days, the protocol is rebuilt and a month is added at no extra cost."]
    ],
    sticky: "Book my 15-minute call",
    /* V2: the book button directly under the score on the results page */
    topCta: { button: "Book my 15-minute call", note: "Fifteen minutes. We go through this reading together." },

    /* Personal fit: shown in the call block after the closing video, before the program list.
       {name} is the person's first name; with no name the heading starts at "Your reading".
       Rows: [what their answers show, what the six months does about it]. Program facts only (from Etienne, Nov 25). */
    fit: {
      code: "CAL-07 · WHY THIS FITS",
      heading: "{name}, your reading is the kind I build the Six-Month Calibration for.",
      lead: "Here's what your answers show, and what the six months does about it.",
      button: "Book my 15-minute call",
      byResult: {
        "01A": { rows: [
            ["You wake at night and can't get back to sleep.", "We work out which cause it is first, with the checks and bloodwork where they're needed, then change that one thing."],
            ["There are about ten possible causes, and guessing wastes months.", "I adjust the protocol every week, based on how your nights go and the data we collect."],
            ["The day starts tired before it starts.", "When a night goes badly, you text me and hear back within 24 hours."]],
          close: "{name}, each broken night costs you the next day. Six months gives us time to find the cause, change it and measure the difference." },
        "01B": { rows: [
            ["You sleep the hours and still wake up tired.", "We look at what happens during the night and in your bloodwork, beyond the hours in bed."],
            ["More sleep hasn't fixed it.", "The basics come first: light, food timing, training and the room. Targeted work comes in if those don't move it."],
            ["You don't know what to change first.", "The protocol is built around your history and changed every week as the data comes in."]],
          close: "{name}, eight hours that don't restore you is a signal worth reading properly. Six months gives us time to find out why and measure the change." },
        "02A": { rows: [
            ["Your body stays switched on after the day is done.", "We start with the basics that bring stress hormones down: food, light, training load and your evenings."],
            ["Switching off has become something you try to force.", "Supplementation comes in only where your situation calls for it, and bloodwork shows us what's working."],
            ["Stress shows up in your sleep and your energy the next day.", "The protocol changes every week based on your progress, so what isn't working gets replaced."]],
          close: "{name}, staying wired into the evening costs you sleep and the next morning. Six months gives us time to bring it down and measure the change." },
        "02B": { rows: [
            ["By evening you have nothing left for the people at home.", "We look at where your energy goes during the day, and what your bloodwork says about the supply."],
            ["Coffee and willpower carry you to dinner, then run out.", "The basics come first: meals, light, training and recovery. Targeted work comes in when those aren't enough."],
            ["You can't tell which part of the day costs you most.", "I adjust the protocol every week from your progress, and you can text me any time with a reply within 24 hours."]],
          close: "{name}, the evening is when the people who matter get you. Six months gives us time to find where the energy goes and measure what changes." },
        "03A": { rows: [
            ["The weekend goes to recovering from the week.", "We look at what's slowing recovery: sleep, food, training load and the markers on your bloodwork."],
            ["Rest doesn't seem to refill the tank.", "The protocol starts with the basics and adds targeted work only when your situation calls for it."],
            ["Every week ends the same way.", "It changes every week based on your progress, so we see quickly what works for you."]],
          close: "{name}, a weekend spent recovering is a weekend gone. Six months gives us time to find what's draining you and measure the change." },
        "03B": { rows: [
            ["Training takes days to recover from.", "We look at repair: protein, carbohydrate, sleep, training load, and the markers on your bloodwork that slow it down."],
            ["You're putting in the work and losing days to it.", "The protocol is built around your training and your goal, and adjusted every week from how you recover."],
            ["You're never sure whether to push or back off.", "You text me any time and hear back within 24 hours, with short check-in calls when you need them."]],
          close: "{name}, slow recovery limits every session that follows. Six months gives us time to find what's slowing it and measure the change." },
        "04A": { rows: [
            ["Your day runs on caffeine.", "We rebuild the supply first: meals, carbohydrate, light and sleep. Then we look at the caffeine."],
            ["Without it you can't get going.", "Bloodwork shows us what the caffeine is covering for, so we can work on that."],
            ["Cutting back on your own hasn't stuck.", "The protocol changes every week based on your progress, and you can text me when a day goes sideways."]],
          close: "{name}, a day that runs on caffeine is borrowing from tomorrow. Six months gives us time to rebuild the supply and measure the change." },
        "04B": { rows: [
            ["Meals get skipped or grabbed on the run.", "We start with the basics: when you eat, what you eat, and a routine that fits your day."],
            ["Your energy rises and crashes with them.", "Bloodwork shows us how your body is handling the gaps, and the protocol is built around that."],
            ["Busy days make the plan fall apart.", "It changes every week based on your progress, and you can text me any time with a reply within 24 hours."]],
          close: "{name}, skipped meals cost you the afternoon. Six months gives us time to build steady fuel into your days and measure the change." },
        "05A": { rows: [
            ["You focus for minutes, then drift.", "We look at the inputs first: sleep, fuel, light and caffeine. Then bloodwork for what a questionnaire can't see."],
            ["Pushing harder hasn't fixed it.", "Targeted work comes in only when your situation calls for it, and we measure whether it helps."],
            ["Your work needs more attention than you can give it right now.", "The protocol changes every week based on your progress, and you can text me with a reply within 24 hours."]],
          close: "{name}, attention is what your work runs on. Six months gives us time to find what's breaking it and measure the change." },
        "05B": { rows: [
            ["The hard tasks keep getting pushed to later.", "We look at what's behind it first: sleep, fuel, stress load and the markers on your bloodwork."],
            ["You know what needs doing and can't get started.", "The basics come first, with targeted work added only when your situation calls for it."],
            ["Each delay adds to the pile.", "The protocol changes every week from your progress, and you can text me any time with a reply within 24 hours."]],
          close: "{name}, every task you push to tomorrow is still waiting tomorrow. Six months gives us time to find what's holding you back and measure the change." },
        "06A": { rows: [
            ["Your habits are in order and your energy is still flat.", "We go to the bloodwork, including the markers a standard panel leaves out."],
            ["The obvious fixes are already done.", "Targeted work comes in where your results call for it, built around your history and your goal."],
            ["You've been told everything looks normal.", "The protocol changes every week based on your data, so we can see what's moving."]],
          close: "{name}, flat energy with good habits points to something a questionnaire can't see. Six months gives us time to find it and measure the change." },
        "06B": { rows: [
            ["Your reading is in range.", "We record your baseline while you feel well, with bloodwork that becomes your own reference."],
            ["You want to stay here as life gets busier.", "The protocol is built around your goal and adjusted every week from your data."],
            ["You want to know what a better version looks like.", "You text me any time with a reply within 24 hours, and we book short check-in calls when you need them."]],
          close: "{name}, in range is where we start from. Six months gives us time to see how much better it gets, and to measure it." }
      }
    }
  },

  /* ---------- Admin: the opener written into each Text / WhatsApp / email button ---------- */
  admin: {
    /* Each result's own question follows this line (see "opener" on every result). */
    openerStart: "Hey {name}, Etienne here from CalibreX. Saw your energy reading come through.",
    emailSubject: "Your CalibreX energy reading",
    /* V2 follow-up texts, shown in order on each lead in the admin. {name} first name, {result} their result name,
       {link} the booking link. Text 1 is the approved opener (openerStart + the result's own opener). */
    scripts: [
      { when: "Send this first", text: "{opener}" },
      { when: "When they reply", text: "Makes sense, {name}. From your answers, the pattern that stands out is {result}. I'd like to go through your reading with you and tell you what I'd check first. Do you have fifteen minutes this week?" },
      { when: "When they say yes", text: "Here's my calendar, pick any time that suits you: {link}. I'll have your reading open when we talk." },
      { when: "No reply after 2 days", text: "Hey {name}, circling back on your energy reading. Still happy to go through it with you, fifteen minutes. Want me to send my calendar?" }
    ]
  }
};
