/* 15.10 Vertigo · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-vertigo";
  // note: LETTER REF
  Q2.sba({ id: "n15-vertigo-01", lec: L, ref: "#apparatus", src: ["hippo-neuro-Q100"],
    q: "A 36-year-old male presents to your family practice with a concern of dizziness. He says the episodes last for about 30 seconds, are typically triggered when he “moves too fast,” and when they occur it feels like the room is “spinning around him.” He denies any changes in hearing. He does not take any medications and his past medical history is unremarkable. Given the most likely diagnosis, what treatment would you suggest?",
    options: ["Reassurance, vestibular rehabilitation exercises, no pharmacologic treatment", "Reassurance, rest, and symptomatic treatment (e.g. gravol)", "Smoking cessation, reduced-salt diet, diuretics, anti-nausea drugs", "Reassurance, NSAIDs, beta-blockers, calcium-channel blockers, tranquilizers, 5-HT agonists"],
    a: 0, why: "The stem suggests BPPV and it can be treated with particle reposition maneuvers, which are considered as a type of vestibular rehabilitation exercise. “Reassurance, rest, and symptomatic treatment (e.g. g…” describes symptomatic treatment for vestibular neuronitis. “Smoking cessation, reduced-salt diet, diuretics, ant…” describes treatment options for Meniere’s Diseases. “Reassurance, NSAIDs, beta-blockers, calcium-channel…” describes treamnt for migrainous vertigo." });

  Q2.sba({ id: "n15-vertigo-02", lec: L, ref: "#apparatus", src: ["hippo-neuro-Q104"],
    q: "You are on your ER rotation and a 20-year-old patient presents with significant eye discharge that started in the last 10 hours. On history, the patient tells you she had sexual intercourse 2 days ago. She did not use any protection methods. What is the most likely diagnosis?",
    options: ["Anterior uveitis", "Viral conjunctivitis", "Gonococcal conjunctivitis", "None of the above"],
    a: 2, why: "Given the patient’s history and symptoms, this is consistent with a gonococcal conjunctivitis" });

  // note: LETTER REF; FLAG: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 10 - Vertigo , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n15-vertigo-03", lec: L, ref: "#apparatus", src: ["hippo-neuro-Q108"],
    q: "Which of the following is characteristic of benign positional paroxysmal vertigo (BPPV)? Pick all that apply",
    options: ["Brief episodes of vertigo", "Motion sensitivity", "Vision loss", "Both “Brief episodes of vertigo” and “Motion sensitivity”", "“Brief episodes of vertigo”, “Motion sensitivity” and “Vision loss”"],
    a: 3, why: "From 10 - Vertigo. In BPPV a loose otoconium drifts into a semicircular canal (usually the posterior canal, since it sits lowest). The note's features follow from that: “Brief episodes of vertigo” is true: episodes are brief, under a minute, in the seconds-to-minutes row of the duration table. “Motion sensitivity” is true: attacks are triggered by head movement (looking up, rolling over in bed), and are diagnosed with Dix-Hallpike and cured with Epley. “Vision loss” is false: BPPV is purely vestibular, with no hearing loss and no vision loss. So both “Brief episodes of vertigo” and “Motion sensitivity” (“Brief episodes of vertigo” and “Motion sensitivity”: is right, and “Brief episodes of vertigo”, “Motion sensitivity” and “Vision loss” fails for including vision loss." });

  Q2.sba({ id: "n15-vertigo-04", lec: L, ref: "#apparatus", src: ["hippo-neuro-Q109"],
    q: "A 36-year-old male presents to your family practice with a concern of dizziness. He says the episodes last for about 30 seconds, are typically triggered when he “moves too fast,” and when they occur it feels like the room is “spinning around him.” He denies any changes in hearing. He does not take any medications and his past medical history is unremarkable.\nWhat is the best course of management for a patient presenting with the symptoms in Question 13?",
    options: ["Referral to ENT", "Labyrinthectomy", "Particle repositioning", "None of the above"],
    a: 2, why: "Particle repositioning is the first course of management for patients with BPPV" });

  Q2.sba({ id: "n15-vertigo-05", lec: L, ref: "#apparatus", src: ["workbook-neuro-Q64"],
    q: "Which of the following is a characteristic of Meniere's disease?",
    options: ["Sensorineural hearing loss in the low frequency range (125 Hz to 1000 Hz)", "Fluctuating hearing loss", "Sudden attacks of vertigo preceded by tinnitus", "Both a) and b)", "All of the above"],
    a: 4, why: "Meniere's disease is characterized by all of: sensorineural hearing loss in the low frequency range, sudden attacks of vertigo lasting minutes to hours preceded by tinnitus, aural fullness, and fluctuating hearing loss. The low-frequency detail distinguishes it from presbycusis (high frequencies, Q6), and the minutes-to-hours duration distinguishes it from BPPV (seconds, Q70)." });

  Q2.sba({ id: "n15-vertigo-06", lec: L, ref: "#apparatus", src: ["workbook-neuro-Q68"],
    q: "Which one of the following matches the vestibular organ with its proper function?",
    options: ["anterior and posterior semicircular canals – sense head position relative to gravity", "horizontal semicircular canals – sense linear acceleration", "otoliths – sense nodding of head forward and backward", "anterior and posterior semicircular canals – sense shaking of head right and left", "horizontal semicircular canals – sense shaking of head right and left"],
    a: 4, why: "The division of labour: Semicircular canals sense angular motion — horizontal canals for shaking the head right and left; anterior and posterior canals for nodding forward and backward Otoliths sense linear acceleration and head position relative to gravity Every distractor swaps a canal function with an otolith function or swaps the two canal planes." });

  Q2.sba({ id: "n15-vertigo-07", lec: L, ref: "#apparatus", src: ["workbook-neuro-Q70"],
    q: "Refer to the following case for questions 70-72: A 65-year-old woman presents to your clinic complaining of episodic vertigo over the past three weeks. Her initial episode occurred when she was lying down in bed and rolled over from her right to left side. She stated that the vertigo woke her up and felt like the \"room was spinning.\" The episodes only last for seconds and are aggravated by very specific head movements, such as when looking up to reach for something from her cupboard. She claims the vertigo is associated with nausea but no vomiting.\nWhat is the most likely cause of her vertigo?",
    options: ["Labyrinthitis", "Aminoglycoside induced ototoxicity", "BPPV", "Meniere's disease", "Vertigo in migraine"],
    a: 2, why: "Episodic vertigo , aggravated by very specific head movements and lasting only seconds is BPPV (benign paroxysmal positional vertigo). The duration is the discriminator: much shorter than Meniere's , which lasts minutes to hours (Q64)." });

  Q2.case({ id: "n15-vertigo-08", lec: L, ref: "#apparatus", src: ["workbook-neuro-Q71", "workbook-neuro-Q72"],
    stem: "A 65-year-old woman presents to your clinic complaining of episodic vertigo over the past three weeks. Her initial episode occurred when she was lying down in bed and rolled over from her right to left side. She stated that the vertigo woke her up and felt like the \"room was spinning.\" The episodes only last for seconds and are aggravated by very specific head movements, such as when looking up to reach for something from her cupboard. She claims the vertigo is associated with nausea but no vomiting.",
    parts: [
      { type: "sba", ref: "#apparatus",
        q: "How would you confirm her diagnosis?",
        options: ["head MRI", "Dix-Hallpike maneuver", "cranial nerve exam", "audiometry", "tilt table test"],
        a: 1, why: "BPPV is diagnosed on a positive Dix-Hallpike maneuver . How it is performed: patient sits upright with legs extended; the head is rotated 45° to the right; the clinician helps them lie back quickly with the head held in ~20° of extension; the eyes are observed for about 45 seconds. The characteristic positive finding is a direction-specific rotatory nystagmus with a 2-5 second latency. The nystagmus is of limited duration (15-20 seconds), reverses direction when the patient sits up, and is fatiguable — repeated testing produces less and less nystagmus." },
      // note: LETTER REF
      { type: "sba", ref: "#apparatus",
        q: "How is this condition treated?",
        options: ["Reassurance", "Particle repositioning maneuver", "Low sodium diet", "Both a) and b)", "All of the above"],
        a: 3, why: "Treatment options for BPPV include reassurance, habituation exercises, particle repositioning manoeuvre, or surgery. “Low sodium diet” is excluded because a low sodium diet is the Meniere's treatment, not a BPPV one — which is what makes “Both a) and b)” rather than “All of the above” correct." },
    ],
  });

})();
