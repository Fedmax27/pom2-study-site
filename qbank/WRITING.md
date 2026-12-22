# Writing MSK + Neuro questions (qbank engine v2)

This is the house spec for every question in `qbank/data/v2/`.

## 0. LITE MODE (Max, 2026-12-13) — overrides every sizing and sourcing rule below
- **Size: about 7–12 units per lecture**, gauged by content; a huge lecture may run ~15, a thin one 5–6. The old 18–48 targets no longer apply.
- **Copy-first:** the classmate questions ARE the bank. Keep their stems, options, keys and explanations essentially as written — fix only real errors (per their flags or the lecture page), expand abbreviations, and remove references to option letters (options shuffle, so "option B" in a stem or explanation must go). Do not reword them into new vignettes.
- **Selection, not completeness:** when a lecture has more classmate questions than the target, keep the best spread across its topics; the rest go unused. "Every qid used" and "every section covered" no longer apply.
- **Own material now and then:** roughly one Claude-written multi-part case or matching set per lecture where it earns its place, in the style of sections 1–4; original sba's mainly where classmate questions are few or missing.
- Everything else (data format, ids, `src`, answer-cue limits, no doses, full names, case integrity) still applies.

## 0b. READABILITY (Max, 2026-12-15) — overrides copy-first where they clash
Max found some questions "so hard to answer, especially if they have a huge block of text and like 20 choices". Copying a classmate question does not excuse these:
- **Choices:** sba 4–5 options; sata and pick at most 7 (2–4 right, never all); match at most 10 options for 3–5 short patients. Trim a long classmate list to the options that teach, and join sibling answers into one option ("Blood cultures and a TB skin test") rather than losing the point.
- **Stems:** aim for 120 words or fewer. Cut social history and negatives that don't change the answer; keep every clue the key depends on. Labs get reference ranges.
- **Paragraphs:** write stems in `<p>…</p>`. A bare `\n` renders as nothing, so the vignette and the question run together into one block.
- **One vignette, one case:** never repeat a vignette across separate questions ("…Later: this is X. What next?"). Join them as one `Q2.case`. A continuation ("The results showed…", "Several months later…") is always a later case part, never a stand-alone question, because the bank shuffles.
- **No missing pictures:** a stem never says "shown", "below" or "what does the X-ray show" unless `img` is attached. Otherwise write the findings in words (a clinical photo of a patient stays off the site: always words).
- **No pointers to other questions** ("the same patient from question 36", "see Q75", "the man above"): the bank shuffles, so every question carries its own facts.
- **No editing notes** in what students see ("(stem copied from the lecture…)").
- **No leftover answer letters** in explanations ("Nd “X”.", "N, O, and P.", "A Osteomyelitis…"), and no doses in options or explanations.

## 1. Level and style

**Year 2, exam-hard, inside the lectures.**
- **Patient first.** At least 3 in 4 stems are patient vignettes. A vignette gives:
  - name and age, and the setting (ED, family practice, ward, rink-side, pediatric clinic)
  - the complaint and its timeline, plus the history and medications that matter
  - exam findings, and vitals when they matter
  - results given as results: labs **with reference ranges** in brackets, imaging as a report or a slide image
- Anatomy and physiology are tested through patients too: "the injury → the deficit", "the deficit → the nerve, root, tract or lesion", "why does this happen".
- **Two steps of reasoning.** Not "what is X?" but "this picture → X → so what do you do / where is it / what explains it". Good stems:
  - lesion localization
  - next best step, or the most appropriate investigation
  - interpreting a result
  - the mechanism behind a finding
  - the complication to watch for
  - what would change management
  - counselling
- **Twin vignettes:** two separate questions that differ by one detail that changes the answer (trauma vs spontaneous, a contraindication, age, one exam finding). Write at least one twin pair per big lecture.
- **Distractors** come from the same category (all diagnoses, all nerves, all tests), are each plausible, and each one is the answer to a nearby question. Common misconceptions make the best distractors.
- **No trivia:** no percentages, likelihood ratios, trial names, eponym-only recall, doses or durations. A number appears only when the number *is* the decision (a time since onset that decides thrombolysis, a lab value to interpret).
- **Hardness check:** at most 1 in 5 sba's may hinge on a single page fact recognised from a keyword. Everything else needs a second step:
  - localize, then the cause or next step
  - interpret a result, then act on it
  - a detail that flips the decision
  - a distractor that is right for a nearby scenario
- **Traps the cold reviews keep finding:**
  - **"Most important / single best" claims the page doesn't rank:** make the stem decide it ("most urgent today", the others already controlled).
  - **A newer or alternative approach a strong student could pick:** say in the stem why it isn't available, or explain it away in the `why`. Examples are MRI instead of CT, or perfusion-guided treatment.
  - **Order items that include steps done together**, such as CTA and CT perfusion in one sitting.
  - **A hedge option** ("ask the specialist", "individualize") as the only non-committal choice. It reads as the key.
  - **Two matching items that both fit one option** because a distinguishing clue is missing.
- NOT/EXCEPT stems are rare (at most 1 in 15). The NOT is in capitals.
- **Names:** use full names for muscles, nerves, ligaments and conditions (flexor carpi ulnaris, not FCU). Common test and setting abbreviations are fine: CT, MRI, CTA, ECG, EEG, EMG, CSF, ED, ICU, BP, GCS, INR, CK, CRP, ESR, tPA.
- **Style:** Canadian spelling and units (mmol/L, °C, family doctor), plain sentences and short paragraphs. Bold with `<b>` only in explanations.

## 2. Sources and accuracy
- **The lecture page is the authority.** It's in your source pack, section by section. Every fact a question needs must be on the page or be basic medicine that the page assumes.
- **Every classmate question in your pack must be used.** Their qid goes in `src` of the entry that tests the same point.
  - One entry may absorb several qids (a case built from a CBL case's 3 questions; a matching set that absorbs 4 pairing items).
  - "Used" means your question tests that point. Make it harder and patient-based. Reword everything: never copy their wording, names or numbers.
  - Check their key against the page. **Read THEIR FLAG lines**: they mark doubtful keys. Where the page and their key disagree, follow the page.
  - If one of their questions tests a fact that isn't on our page, keep it only if it's standard, correct medicine on the lecture's topic. Otherwise test the closest point the page does make, and still cite the qid.
- Questions from the page's "Module checks" or "Practice" sections (Elentra quizzes) are not in your pack on purpose: never copy official quiz questions.

## 3. Coverage
- Every section anchor listed at the top of the pack (except `#objectives`) gets **at least one** question whose `ref` is that anchor. Big sections get several.
- **Size the lecture by its testable content, not to a quota.** As a guide, in units:
  - small lecture (short page, few classmate items): 10–16
  - typical lecture: 18–30
  - big clinical lecture (stroke, headache, fractures): 30–45
- **Mix, by units, per lecture** (a case part = 1 unit; a whole matching set = 1 unit, marked right only when every item is right):
  - about 45% single best answer (`sba`)
  - about 20% case parts (`case`): at least one 2–4 part case in every lecture of 12+ units
  - matching sets (`match`): one set in every lecture of 16+ units, otherwise where a lecture has a natural option list
  - about 15% `sata` + `pick` together
  - about 5% `order`, only where the lecture teaches a real fixed sequence
- Most questions are not multi-part. Use a case when the story genuinely unfolds: diagnosis → result → management → complication.

## 4. The types (data format)

One file per lecture: `qbank/data/v2/src/<lecture-id>.js`. Wrap it in an IIFE and set `const L = "<lecture-id>"`.

**Ids:**
- `n` (Neuro) or `m` (MSK), the week, the lecture slug, then a 2-digit number. The slug is the lecture id without the `wNN-` prefix: `n14-stroke-01`, `m9-knee-1-07`.
- Number entries in file order, whatever their type. Never reuse an id.

Every entry has `id`, `lec: L`, `ref: "#anchor"`, `src: [qids]` (omit for an original), and `why`. Options are shuffled by the engine, so `a` can point anywhere; matching options are not shuffled.

### sba: single best answer (5 options)
```js
Q2.sba({ id: "m8-neurovascular-forearm-04", lec: L, ref: "#median", src: ["workbook-msk-Q51"],
  q: "<p>Priya, 52, a dental hygienist, has had 4 months of numbness in her right thumb, index and middle fingers that wakes her at night; shaking the hand helps. She has thenar wasting and weak thumb abduction. Sensation over the thenar eminence itself is normal.</p><p>Which finding best places the lesion at the wrist rather than in the forearm?</p>",
  options: ["Normal sensation over the thenar eminence", "Weak thumb abduction", "Numbness of the index and middle fingers", "Symptoms at night eased by shaking", "Wasting of the thenar eminence"],
  a: 0,
  why: "The <b>palmar cutaneous branch</b> of the median nerve leaves the nerve above the wrist and runs <b>over</b> the carpal tunnel, so thenar skin stays normal in carpal tunnel syndrome but goes numb with a forearm lesion. Weak abduction, thenar wasting and finger numbness happen with a lesion at either level. Night symptoms are typical of carpal tunnel but don't localize." });
```

### sata: select all that apply (5–6 options, 2–4 right, never all)
```js
Q2.sata({ id: "...", lec: L, ref: "#gca",
  q: "<p>Ruth, 74, has 3 weeks of a new right temporal headache and jaw pain when she chews. Her ESR is 88 mm/h (0–30).</p><p>Which are appropriate today? Select all that apply.</p>",
  options: ["Start high-dose prednisone", "Book a temporal artery biopsy", "Ask about vision changes and check acuity", "Hold steroids until the biopsy result", "Start a triptan", "Order an MRI of the brain"],
  a: [0, 1, 2], why: "..." });
```

### pick: "Choose the N…" (6–8 options, exactly N right; the stem states N)
```js
Q2.pick({ id: "...", lec: L, ref: "#icu",
  q: "<p>…</p><p>Choose the 2 measurements that best decide whether he needs the ICU today.</p>",
  options: ["Forced vital capacity", "Strength of his cough and swallow", "Serum creatine kinase", "Nerve conduction studies", "MRI of the spine", "A repeat lumbar puncture"],
  a: [0, 1], why: "..." });
```

### order: a real sequence (4–6 steps, listed in the RIGHT order; the engine shuffles them)
```js
Q2.order({ id: "...", lec: L, ref: "#open-fractures",
  q: "<p>Sam, 24, has an open tibial fracture after a motorbike crash. Put the first steps of his care in order.</p>",
  options: ["Primary survey and resuscitation", "Neurovascular exam of the limb", "IV antibiotics and tetanus cover", "Irrigation and debridement in the operating room", "Definitive fixation"],
  why: "..." });
```

### match: extended matching (6–10 options, 3–5 patient items, at least one option unused)
```js
Q2.match({ id: "...", lec: L, ref: "#nerve-injuries", src: ["workbook-msk-Q61"],
  q: "<p><b>Upper-limb nerve injuries.</b> For each patient, choose the nerve most likely injured.</p>",
  options: ["Axillary nerve", "Long thoracic nerve", "Musculocutaneous nerve", "Radial nerve in the spiral groove", "Posterior interosseous nerve", "Median nerve at the wrist", "Anterior interosseous nerve", "Ulnar nerve at the elbow"],
  items: [
    { q: "Ben, 22, broke his mid-shaft humerus; he can't extend his wrist or fingers and the back of his hand between thumb and index finger is numb.", a: 3, why: "…one or two sentences…" },
    { q: "Grace, 45, had an axillary dissection; her scapula sticks out when she pushes against a wall.", a: 1, why: "…" },
    { q: "…", a: 6, why: "…" },
  ],
  why: "Optional overall teaching point." });
```
Options come from one category in a logical or alphabetical order. Items are separate patients, each 1–3 sentences. Every item gets its own `why`.

### case: a multi-part case (2–4 parts)
```js
Q2.case({ id: "...", lec: L, ref: "#gbs", src: ["new-neuro-Q60", "new-neuro-Q61"],
  stem: "<p>Daniel, 34, has 4 days of tingling feet and hands, and today needs help on the stairs. Two weeks ago he had diarrhoea after a barbecue. HR 104; BP 152/94, then 98/60 ten minutes later. Hip flexors 3/5, arms 4/5, ankle and knee reflexes absent, vibration reduced at the toes, no sensory level on the trunk.</p>",
  parts: [
    { type: "sba", q: "Where is the lesion?", options: ["Peripheral nerves and roots", "Anterior horn cells", "Neuromuscular junction", "Thoracic spinal cord", "Muscle"], a: 0, why: "…" },
    { type: "pick", add: "<p>A lumbar puncture shows protein 1.2 g/L (0.15–0.45) and 2 white cells/µL (0–5).</p>",
      q: "Choose the 2 measurements that best decide whether he needs the ICU today.", options: [ … ], a: [0, 1], why: "…" },
    { type: "sba", q: "Which treatment is most appropriate?", options: ["Intravenous immunoglobulin", "Intravenous methylprednisolone", "Pyridostigmine", "Oral prednisone", "Observation until he stops worsening"], a: 0, why: "…" },
  ],
  wrap: "Ascending weakness with areflexia after diarrhoea is Guillain-Barré: watch breathing and swallowing, and treat with IVIG or plasma exchange, never steroids." });
```

**Case rules:**
- The stem is shown above every part. A part's `add` is new information shown from that part on, and it stays visible for the later parts.
- Each part must be answerable from the stem plus the adds so far, and must not need any other question.
- **Never write "the previous question", "part 1" or "above".** Write "this patient" or "him".
- A later part may give away an earlier answer ("The CT confirms a subarachnoid hemorrhage"), because earlier parts lock.
- Part types: `sba`, `sata`, `pick`, `order`. Mix them. Every case has a one-line `wrap`.

**Images:** `img: "assets/images/week-14/stroke/ct-early-ischemic.jpg"` and a neutral `alt`, on an entry or a part. Use an image only when reading it *is* the task (a CT, MRI, x-ray or clinical sign). The pack prints each image's alt text: if the image's slide title or labels give the answer away, don't use it. The alt you write must not give the answer either. No intimate clinical photographs.

## 5. Answer cues (Max can spot these, so they ruin a question)
- The right answer must not be the longest or most detailed option more than about 1 time in 5, nor systematically the second longest. Move qualifiers into the explanation and give distractors matching detail. The validator prints the rates per lecture.
- No lone look-alike pair: if two options differ by one word, add a third variant or reword.
- No "all/none of the above". No giveaway parentheticals in the answer.
- Grammar must not cue the answer (a/an, singular/plural).
- The stem must not repeat a word that appears only in the right option.

## 6. Explanations (`why`)
- About 60–140 words:
  - why the right answer is right, using the clues in the stem
  - why the 1–3 most tempting wrong options are wrong, naming them
  - one sentence of the lecture's teaching point
- Bold the key terms with `<b>`. Don't mention the class qbank, keys or flags.

## 7. Before you hand in a lecture
1. Run `python3 qbank/tools/check_v2.py src/<lecture-id>.js` and fix every ERROR.
   - It lists sections with no question and classmate qids not used: get both to zero.
   - It prints the type mix, the patient share and the answer-length cue rates: fix those too.
2. Re-read every item as a student who hasn't seen the key:
   - Is there exactly one defensible answer?
   - Is everything needed in the stem?
   - Could it be answered without the stem (too easy)?
   - Does any option give itself away?

## 8. The clinical disease set (Max, 2026-12-22)
`qbank/data/clinical/{endo,repro,msk,neuro}.js`: questions on diseases and syndromes, with less physiology. Tag each entry `set: "clinical"` and the "Clinical diseases" button on the question bank picks it up for the unit tab. Entries still belong to a lecture, so they also appear in that lecture's practice. Standard medicine beyond the lecture page is allowed here. Ids are `clin-<unit>-NN`; never reuse one.

Extra rules, from the NBME item-writing guide (https://nbme.org/item-writing-guide) and the Medical Council of Canada guidelines (https://mcc.ca/media/Multiple-choice-question-guidelines.pdf):
- **Cover the options.** A prepared student should be able to answer from the stem and the question alone.
- **Ask for a decision** (diagnosis, next step, best treatment, where is the lesion). Avoid "which is NOT" and "which should be avoided": ask for the safest choice instead.
- **One category.** All options are diagnoses, or all are tests, or all are treatments.
- **Every wrong option is a mistake a real student makes.** No joke options.
- **No bold in stems** (matching-set titles are fine): it points at the clue.
- **The right option isn't the longest**, but don't make it always short either.
- **No stereotypes.** Mention a job, ethnicity or lifestyle only when it changes the answer.
- **Record a source.** Check every answer and explanation against the lecture page or a current guideline, and add a row to [CLINICAL-SOURCES.md](CLINICAL-SOURCES.md).

Check with `node qbank/tools/check_clinical.js` (`-v` lists keys that are the longest option).
