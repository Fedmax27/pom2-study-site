/* 13.8 Neuro-ophthalmology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-neuro-ophthalmology";
  Q2.sba({ id: "n13-neuro-ophthalmology-01", lec: L, ref: "#diplopia", src: ["hippo-neuro-Q38"],
    q: "A 48 year old female complains of double vision. She is currently on ramipril, hydrochlorothiazide, metformin, and acetazolamide. Cranial nerve exam reveals an intorted left eye, but pupil sizes are normal. What is the most likely cause of her diplopia?",
    options: ["Unruptured berry aneurysm", "Ruptured berry aneurysm", "Diabetes complication", "Congenital"],
    a: 2, why: "Intorted eye is a 3rd nerve palsy, with parasympathetics spared. Diabetes affects the microvasculature, which can spare the parasympathetic innervation for pupil size." });

  // note: LETTER REF
  Q2.sba({ id: "n13-neuro-ophthalmology-02", lec: L, ref: "#diplopia", src: ["new-neuro-Q2"],
    q: "<p>A man notices that his pupils are different sizes. His left upper eyelid sits slightly lower than the right, and his left pupil looks smaller. His eye movements are full and he has no double vision.</p><p>His pupils are compared in bright light and in the dark. In bright light they are almost the same size. In the dark, the right pupil dilates widely but the left stays small.</p><p>What is the pupillary abnormality?</p>",
    options: ["Left Horner syndrome", "Right third nerve palsy, pupil involved", "Left third nerve palsy, pupil involved", "Right Horner syndrome"],
    a: 0,
    why: "Ask the lecture's question: <b>is the right pupil big, or is the left pupil small?</b> That is, a right parasympathetic problem or a left sympathetic one. The light-and-dark comparison answers it. The difference is small in bright light and much larger in the dark, where the right pupil dilates normally and the left can't. A pupil that can't dilate has lost its <b>sympathetic</b> supply, so the small left pupil is the abnormal one: a <b>left Horner syndrome</b>, with its mild ptosis. A <b>third nerve palsy</b> involving the pupil leaves the big pupil unable to constrict, so the difference would be worst in bright light, and the eye would be down and out with a marked ptosis. A <b>right Horner syndrome</b> would make the right pupil the small one. Next step from the lecture: rule out an <b>internal carotid artery dissection</b>, since the third sympathetic neuron runs along the internal carotid." });

  // flag: "congugate" (for conjugate) is as written on the slide.
  Q2.sba({ id: "n13-neuro-ophthalmology-03", lec: L, ref: "#diplopia", src: ["reviews-neuro-Q6"],
    q: "A patient is presenting with blurry vision. EOMs normal. Gaze congugate. Pupils are equal at baseline. Both pupils constrict when light is shone in the R eye, but when light is shone in the L pupil, it appears to dilate. Where does this localize?",
    options: ["L CN 3", "R CN 3", "L Optic Nerve", "R Optic Nerve"],
    a: 2, why: "The deck's notes: RAPD; often from optic neuritis; can be from MS. The optic nerve is the afferent limb of the light reflex, so a left optic nerve lesion makes both pupils \"dilate\" when the light swings to the left eye." });

  // flag: The key reads only "Refer to the highlighted example below and the accompanying image" — a visual-field diagram printed in the PDF (p. 322) that is not carried into this note.; FLAG: 07 - Neurophthalmology is where the lecture names the quadrantanopias: a lesion of the upper bank of the left occipital lobe gives a right homonymous inferior quadrantanopia. 11 - Neurophysiology of Vision goes only as far as homonymous hemianopia. The question stays in the Week 12 set but now sends you to 07 - Neurophthalmology first. Reader report #246.
  Q2.sba({ id: "n13-neuro-ophthalmology-04", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q11"],
    q: "If a patient cannot see objects in the bottom right side of their vision (from both eyes), what type of visual deficit would this be called?",
    options: ["Right homonymous hemianopia", "Left homonymous inferior defect", "Right homonymous inferior quadrantanopia", "Left homonymous superior quadrantanopia", "Bitemporal hemianopia"],
    a: 2, why: "Right homonymous inferior quadrantanopia. Build the name from the three descriptors in the stem: right side of vision, both eyes (= homonymous), and only the bottom quarter (= inferior quadrantanopia rather than a full hemianopia). See homonymous hemianopia ." });

  Q2.sba({ id: "n13-neuro-ophthalmology-05", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q111"],
    q: "When you are using your eyes to track a plane flying across the sky in the distance, the type of eye movement you are using is:",
    options: ["Saccade", "Pursuit", "Vergence", "Vestibular ocular reflex", "Nystagmus"],
    a: 1, why: "Smooth pursuit allows tracking of objects moving across the field of vision without moving the head. Two constraints that define it against the distractors: you cannot use smooth pursuit without a moving object, and pursuit differs from the vestibulo-ocular reflex, which only occurs when you turn your head while staring at a stationary object." });

  Q2.sba({ id: "n13-neuro-ophthalmology-06", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q90"],
    q: "A 50-year-old man comes to your clinic because he is seeing double. You determine he has a left abducens palsy. Which direction(s) is he incapable of moving his eye?",
    options: ["Left eye - Straight up", "Right eye - Straight down", "Left eye - abduct", "Left eye - adduct", "Right eye - abduct"],
    a: 2, why: "The abducens nerve (CN VI) supplies the lateral rectus, which abducts the eye (lateral gaze). Damage to the left abducens causes ipsilateral weakness of the left lateral rectus — so he cannot abduct the left eye. The name carries the function: abducens abducts ." });

  Q2.sba({ id: "n13-neuro-ophthalmology-07", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q91"],
    q: "You are evaluating a patient on their extraocular eye movements and want to test the action of superior rectus alone. Which of the directions do you tell the patient to look?",
    options: ["Left eye - abduct and up; Right eye - abduct and up", "Left eye - adduct and up; Right eye - adduct and up", "Left eye - abduct and down; Right eye - abduct and down", "Left eye - adduct and down; Right eye - adduct and down"],
    a: 0, why: "To test a muscle you test its primary action. In isolation the superior rectus elevates and adducts, with elevation primary — but the inferior oblique also elevates the eye, so its upward pull has to be eliminated. The trick is the axis of the globe: ABduct (toward the ear) → aligns the superior and inferior recti with the axis of the globe, so only they can move the eye up or down ADduct (toward the nose) → aligns the superior/inferior obliques with the axis, making them the primary vertical movers So abduct + elevate isolates superior rectus." });

  Q2.sba({ id: "n13-neuro-ophthalmology-08", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q92"],
    q: "You are evaluating a patient in your family medicine practice who presents with an eye that is \"up and in\". Which nerve and muscle(s) are affected?",
    options: ["Abducens - lateral rectus", "Trochlear - superior oblique", "Trochlear - lateral rectus", "Oculomotor - superior oblique", "Oculomotor - medial rectus, inferior rectus, superior rectus, inferior oblique"],
    a: 1, why: "CN IV (trochlear) innervates superior oblique, which normally depresses and abducts the eye (\"down and out\"). Lose it and the eye rests \"up and in\" — the exact opposite. Note the mechanism of injury: the trochlear nerve is commonly injured by trauma because it is a thin nerve. And contrast Q29, where a CN III lesion leaves the eye \"down and out\" — the two palsies are mirror images." });

  Q2.sba({ id: "n13-neuro-ophthalmology-09", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q93"],
    q: "You are evaluating a patient with the classic symptoms of Horner Syndrome. Which of the following would you expect to see in this patient?",
    options: ["Mydriasis", "Vasoconstriction", "Diaphoresis", "Corneal reflex"],
    a: 3, why: "Horner's syndrome classically gives miosis, ptosis and anhidrosis — all ipsilateral — from a lesion of the cervical sympathetic trunk. So “Mydriasis” (mydriasis), “Vasoconstriction” (vasoconstriction) and “Diaphoresis” (diaphoresis) are each the opposite of what a sympathetic lesion produces. Of the four, only the corneal reflex remains intact, because the long ciliary nerve (a branch of the optic nerve) carries the afferent limb of the corneal reflex, and only the sympathetic fibres travelling through it are lost. Those sympathetic fibres innervate the dilator pupillae, so losing them leaves the pupil CONSTRICTED. Clinically useful corollary: the presence or absence of a corneal reflex distinguishes true Horner syndrome from a problem with the long ciliary nerve itself." });

})();
