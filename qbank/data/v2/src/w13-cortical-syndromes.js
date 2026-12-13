/* 13.7 Cortical Syndromes · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-cortical-syndromes";
  // SKIPPED (pairing/unkeyed/free): new-neuro-Q188, new-neuro-Q189
  Q2.sba({ id: "n13-cortical-syndromes-01", lec: L, ref: "#why", src: ["hippo-neuro-Q40"],
    q: "A patient has a lesion in the left occipital lobe. Which of the following may she present with?",
    options: ["Loss of blink reflex in the right eye", "Loss of blink reflex in the left eye", "Neglect of items on the right side", "Neglect of items on the left side"],
    a: 2, why: "Blink reflex is still intact in patients with visual neglect. The occipital lobe sees items on the contralateral side." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 08 - Cortical Syndromes , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n13-cortical-syndromes-02", lec: L, ref: "#why", src: ["hippo-neuro-Q45"],
    q: "What is the difference broca’s aphasia and wernickes aphasia:",
    options: ["Broca’s aphasia involves injury to the frontal lobe, therefore patients have disrupted comprehension. Wernicke’s aphasia involves injury to the parietal lobe, therefore patients have disrupted language expression.", "Broca’s aphasia involves injury to the temporal lobe, therefore patients have disrupted comprehension. Wernicke’s aphasia involves injury to the frontal lobe, therefore patients have disrupted language expression.", "Broca’s aphasia involves injury to the frontal lobe, therefore patients have disrupted language expression. Wernicke’s aphasia involves injury to the temporal lobe, therefore patients have disrupted comprehension.", "Broca’s aphasia involves injury to the parietal lobe, therefore patients have disrupted comprehension. Wernicke’s aphasia involves injury to the temporal lobe, therefore patients have disrupted language expression."],
    a: 2, why: "From 08 - Cortical Syndromes. Broca's area is in the inferior frontal lobe, next to motor cortex, so its aphasia is a motor (expressive) deficit. Wernicke's area is in the posterior temporal lobe, next to auditory cortex, so its aphasia is a sensory (receptive) deficit in understanding. Fluency does not follow comprehension: a Wernicke patient producing nonsense words is still fluent. “Broca’s aphasia involves injury to the frontal lobe,…” swaps the deficits and puts Wernicke's in the parietal lobe. “Broca’s aphasia involves injury to the temporal lobe…” swaps both the lobes and the deficits. puts Broca's in the parietal lobe and gives Wernicke's the expressive deficit." });

  Q2.sba({ id: "n13-cortical-syndromes-03", lec: L, ref: "#why", src: ["module-neuro-Q43"],
    q: "Case 1. A 49 yo laboratory technician developed the sudden onset of difficulty speaking while at work. She is taken to the ER by her colleagues. In the ER, she clearly has difficulty communicating. She is unable to name, is able to follow all commands, has no verbal output, and cannot repeat.\nWhat type of aphasia is she experiencing?",
    options: ["Expressive aphasia", "Receptive aphasia", "Global aphasia"],
    a: 0, why: "Her preserved comprehension with reduced fluency is classic for expressive aphasia (Broca's)." });

  Q2.case({ id: "n13-cortical-syndromes-04", lec: L, ref: "#why", src: ["module-neuro-Q44", "module-neuro-Q45"],
    stem: "Case 1. A 49 yo laboratory technician developed the sudden onset of difficulty speaking while at work. She is taken to the ER by her colleagues. In the ER, she clearly has difficulty communicating. She is unable to name, is able to follow all commands, has no verbal output, and cannot repeat.",
    parts: [
      { type: "sata", ref: "#why",
        q: "What part of her brain is not working? (select all correct answers)",
        options: ["Posterior temporal", "Inferior frontal", "Inferior parietal", "Dominant hemisphere", "Non dominant hemisphere"],
        a: [1, 3], why: "As her aphasia is classic for expressive aphasia (Broca's), the best localization is the inferior frontal lobe of the dominant hemiphere. This is usually the left hemisphere for most people. However, there is a fraction of left handers that have their language located in the right hemisphere." },
      // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
      { type: "sba", ref: "#why",
        q: "Why is it important to report handedness in a patient with a neurological problem?",
        options: ["To determine the dominant hemisphere, where language is usually located", "To predict which side a motor deficit will appear on", "To work out which hemisphere processes vision", "Handedness changes how reflexes are graded", "Left-handed patients are at higher risk of stroke"],
        a: 0, why: "To determine the dominant hemisphere. The dominant hemisphere is where language is located." },
    ],
  });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.; FLAG: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sata({ id: "n13-cortical-syndromes-05", lec: L, ref: "#why", src: ["module-neuro-Q46"],
    q: "Case 2. A medical student's 64 year old uncle has been struggling with his speech for the last 3 months. Her aunt asks the medical student to try an assess her uncle's speech over Facetime so that she knows what to tell their GP on their virtual phone appointment next week.\nWhich language components should be tested? Select all that apply.",
    options: ["Naming", "Comprehension", "Fluency", "Repetition", "Graphesthesia", "Saccadic eye movements"],
    a: [0, 1, 2, 3], why: "The bedside language exam has four components: fluency, comprehension, repetition and naming; together they classify the aphasias. Graphesthesia tests parietal cortical sensation and saccades test eye movements — neither is a language component." });

  Q2.case({ id: "n13-cortical-syndromes-06", lec: L, ref: "#why", src: ["module-neuro-Q47", "module-neuro-Q48"],
    stem: "Case 2. A medical student's 64 year old uncle has been struggling with his speech for the last 3 months. Her aunt asks the medical student to try an assess her uncle's speech over Facetime so that she knows what to tell their GP on their virtual phone appointment next week.",
    parts: [
      { type: "sba", ref: "#why",
        q: "Her uncle is able to name watch, shirt and pen but has difficult coming up with \"stethoscope\" and the \"face\" of the watch. His speech is fluent, but she notices that it is full of conjunctions and pronouns, but very few nouns. What type of aphasia does this match best with?",
        options: ["Global", "Expressive", "Receptive"],
        a: 2, why: "The patient has impaired comprehension (only able to do 2 step commands and not three), which means that this fits best with receptive aphasia. The fact that he has fluent speech also would be consistent with this fact." },
      { type: "sba", ref: "#why",
        q: "His family physician refers him to a neurologist. The neurologist confirms the aphasia, but does not find any other abnormalities on his examination. A CT scan is ordered by the family physician. No abnormalities were found, including no evidence for stroke, tumour, or other pathology. What is the most likely cause for his presentation?",
        options: ["He is likely just depressed.", "A stroke must have been missed by the CT, so an MRI should be ordered.", "This must be a neurodegenerative disease"],
        a: 2, why: "A patient who has progressive language impairment without imaging abnormalities, likely has Primary Progressive Aphasia, which is a neurodegenerative syndrome. Please note, that you are not responsible for knowing the diagnosis \"Primary Progressive Aphasia\". This question serves to point out to you that not all neurological dysfunction can be identified on imaging. In this case, the neurological examination and history serve to establish the diagnosis." },
    ],
  });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-cortical-syndromes-07", lec: L, ref: "#why", src: ["module-neuro-Q49"],
    q: "Case 3. A 53 year old right hand dominant woman has a massive right hemisphere intracranial hemorrhage secondary to an arterial venous malformation. She is admitted to the neurology stroke ward. The day after the hemorrhage, the neurology team does their morning assessment. They note that she has a gaze preference to the right and she cannot move her left arm or leg.\nThe residents asks the patient why she is the hospital. She responds by saying that she is \"in the hospital for testing\". They then ask if she has anything wrong with her at this time. She says that she's only a bit tired. They push further and ask if there is anything wrong with her left side. She says \"no\". What phenomenon is this?",
    options: ["Asomatognosia", "Anosognosia", "Apraxia", "Prosopagnosia", "Receptive aphasia"],
    a: 1, why: "Anosognosia. The unawareness of a significant neurological deficit is called anosognosia. This is one of the neglect syndromes." });

  Q2.case({ id: "n13-cortical-syndromes-08", lec: L, ref: "#why", src: ["module-neuro-Q50", "module-neuro-Q51", "module-neuro-Q52"],
    stem: "Case 3. A 53 year old right hand dominant woman has a massive right hemisphere intracranial hemorrhage secondary to an arterial venous malformation. She is admitted to the neurology stroke ward. The day after the hemorrhage, the neurology team does their morning assessment. They note that she has a gaze preference to the right and she cannot move her left arm or leg.",
    parts: [
      // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
      { type: "sba", ref: "#why",
        q: "One resident next lifts her plegic left arm and presents her left hand to her in her right visual field. He asks her, \"Who's hand is this?\" She responds - \"yours\". What is this neurological phenomenon?",
        options: ["Anosognosia", "Prosopagnosia", "Asomatognosia", "Ideomotor apraxia", "Visual agnosia"],
        a: 2, why: "Asomatognosia. The inability to recognize one's own body parts is called asomatognosia. (A = \"no\", somat = \"body\", gnosia = \"knowledge\"). This is another neglect syndrome." },
      // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
      { type: "sba", ref: "#why",
        q: "Over the next couple of weeks, this patient begins to significantly improve with respect to her left sided weakness. The occupational therapist works with her daily. One morning, they attempt to get her to put on a shirt. She puts her right arm through the appropriate sleeve, but cannot figure out how to get the rest of the shirt on. This is an example of:",
        options: ["Asomatognosia", "Dressing apraxia", "Anosognosia", "Receptive aphasia", "Residual weakness of the left arm"],
        a: 1, why: "Dressing apraxia. The inability to perform a motor task despite having the strength to do so is called apraxia." },
      { type: "sba", ref: "#why",
        q: "The occupational therapist next test her vision. She is able to count fingers when presented separately in both the right and left visual fields. However, when the therapist holds up fingers to count simultaneously in the right and left fields, she is only able to count fingers in the right visual field. What is this called?",
        options: ["Left homonymous hemianopia", "Left visual neglect", "Left visual extinction"],
        a: 2, why: "Extinction is when a patient cannot appreciate stimuli simultaneously presented, but they can appreciate stimuli presented separately. This example demonstrates visual extinction. Extinguishing simultaneous touch would be be an example of sensory/tactile extinction." },
    ],
  });

  // flag: Built from the Schulich Reviews high-yield slide on non-dominant MCA stroke; checked against the upper-year note for Week 13 08 - Cortical Syndromes and Week 14 03 - Approach to Stroke.
  Q2.sba({ id: "n13-cortical-syndromes-09", lec: L, ref: "#why", src: ["reviews-neuro-Q19"],
    q: "A 70-year-old right-handed woman has sudden left face and arm weakness, worse than the leg. She ignores the left side of the room and insists nothing is wrong with her. Which artery is most likely occluded?",
    options: ["Left MCA", "Right ACA", "Right MCA", "Right PCA", "Basilar artery"],
    a: 2, why: "Neglect and anosognosia are non-dominant (right) hemisphere cortical signs, and face + arm > leg is the MCA pattern. A left MCA stroke would give aphasia with right-sided weakness. The ACA favours the leg, and the PCA gives a homonymous hemianopia." });

  Q2.sba({ id: "n13-cortical-syndromes-10", lec: L, ref: "#why", src: ["workbook-neuro-Q34"],
    q: "Which term describes someone who is unable to use a hair brush, despite having the strength to use it?",
    options: ["Ataxia", "Apraxia", "Aphasia", "Agnosia", "None of the above."],
    a: 1, why: "Apraxia is a cortical syndrome: inability to carry out a motor task despite having the power to complete it. The phrase \"despite having the strength\" in the stem is the definitional cue. Ataxia — lack of coordination in movement Aphasia — a language deficit (comprehension, production, or both) Agnosia — inability to recognize objects, persons and sounds despite otherwise normal sensation" });

  Q2.sba({ id: "n13-cortical-syndromes-11", lec: L, ref: "#why", src: ["workbook-neuro-Q36"],
    q: "A 60-year-old male with a large left-sided ischemic stroke sustains significant right-sided paresis of his arm. When asked what has happened to his right arm, he states nothing it's fine. What is this called?",
    options: ["Asomatognosia", "Apraxia", "Agnosognosia", "Selective Amnesia"],
    a: 2, why: "Anosognosia is unawareness of a significant neurological deficit — one of the neglect syndromes. Contrast Q37, which is the other one." });

  Q2.sba({ id: "n13-cortical-syndromes-12", lec: L, ref: "#why", src: ["workbook-neuro-Q37"],
    q: "A 60-year-old male with a large left-sided ischemic stroke sustains significant right-sided paresis of his arm. When asked what has happened to his right arm, he states nothing it's fine.\nThe same patient from question 36 is shown his right arm and asked whose arm is this. He states it must be the arm of the medical student. What is this phenomenon called?",
    options: ["Asomatognosia", "Apraxia", "Agnosognosia", "Selective Amnesia"],
    a: 0, why: "Asomatognosia is the inability to recognize one's own body parts — the second neglect syndrome. The pair is the point: Q36 denies the deficit ; Q37 denies the limb ." });

  Q2.sba({ id: "n13-cortical-syndromes-13", lec: L, ref: "#why", src: ["workbook-neuro-Q5"],
    q: "Susan speaks fluently and with normal intonation and grammar, but has difficulty communicating. She uses the wrong or nonsensical words, omits words, and makes up words, making it impossible to get a point across. What is Susan's diagnosis?",
    options: ["Broca's Aphasia", "Wernicke's Aphasia", "Dysarthria", "Aphonia", "Auditory Agnosia"],
    a: 1, why: "Aphasias are due to damage to language areas or their connections, in the dominant hemisphere. Wernicke's aphasia — a fluent aphasia; Wernicke's area handles comprehension of language and helps you come up with what you want to say , so a lesion gives fluent, nonsensical speech and writing. Broca's aphasia — speech and writing are laboured and broken, because Broca's area produces the motor commands for the words (spoken, written or signed). Dysarthria — a motor speech disorder giving poor articulation. Not a language problem. Aphonia — inability to produce sounds. Auditory agnosia — the auditory association cortex is damaged, so you cannot understand what you hear; you could still read and write." });

  Q2.sba({ id: "n13-cortical-syndromes-14", lec: L, ref: "#why", src: ["workbook-neuro-Q8"],
    q: "Which of the following options would be on your differential diagnosis for a patient presenting with aphasia?",
    options: ["Ischemic Stroke", "Intracranial Hemorrhage", "Hypoglycemia in the setting of a structural lesion", "Hypocalcemia", "“Ischemic Stroke”, “Intracranial Hemorrhage” and “Hypoglycemia in the setting of a structural lesion”", "All of the above"],
    a: 5, why: "All of the above. All options may cause aphasia . The teaching point is that hypocalcemia belongs on the list too, which is what separates “All of the above” from the stroke-hemorrhage-hypoglycemia option — metabolic derangements can unmask focal deficits, so the differential is not purely structural." });

})();
