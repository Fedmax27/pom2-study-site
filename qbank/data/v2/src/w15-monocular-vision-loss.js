/* 15.14 Monocular Vision Loss · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-monocular-vision-loss";
  Q2.sba({ id: "n15-monocular-vision-loss-01", lec: L, ref: "#approach", src: ["hippo-neuro-Q102"],
    q: "A 25-year-old patient presents to your office with right-sided painless vision loss and a left RAPD. Upon examination, you find that their optic disc appears to be swollen. What is the most appropriate next step?",
    options: ["Reassure the patient it will resolve on its own", "Consult with neuro-ophthalmology for management of optic neuritis", "Consult with neurology to investigate underlying Multiple Sclerosis", "Both “Consult with neuro-ophthalmology for management of optic…” and “Consult with neurology to investigate underlying Multiple…”", "B only", "None of the above"],
    a: 3, why: "Optic neuritis is one of the symptoms of MS. For a patient of this age, a referral to neurology to rule out MS is indicated" });

  // flag: The source gave the letter and no reasoning. This explanation is reasoned from 06 - Monocular Vision Impairment , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n15-monocular-vision-loss-02", lec: L, ref: "#approach", src: ["hippo-neuro-Q103"],
    q: "A 55-year-old patient presents to your office to follow up on an injury after a recent car accident. The patient tells you that they’ve been having trouble driving at night often seeing glares and haloes around lights. What is the most likely diagnosis?",
    options: ["Cataracts", "Glaucoma", "Vitreous hemorrhage", "None of the above"],
    a: 0, why: "These symptoms are consistent with cataracts From 06 - Monocular Vision Impairment. Glare and halos around lights that make night driving worse are the classic symptoms in the embedded cataract note. Cataract is opacity of the lens, the leading cause of reversible blindness, and fully treatable with lens replacement. At 55 it fits the age. “Glaucoma” fails: glaucoma is silent until late, then takes peripheral vision first. It does not cause glare. “Vitreous hemorrhage” fails: vitreous hemorrhage (e.g., proliferative diabetic retinopathy) gives sudden floaters or vision loss, with dark mobile spots in the red reflex. “None of the above” fails because A fits. The car accident is incidental; it is simply when the driving problem came up." });

  Q2.sba({ id: "n15-monocular-vision-loss-03", lec: L, ref: "#approach", src: ["hippo-neuro-Q96"],
    q: "An 71-year-old woman walks into your family practice office, complaining of a headache that started recently and scalp tenderness when she combs her hair. On fundoscopy you notice a swollen optic disc and flame hemorrhages. What is the most likely immediate treatment?",
    options: ["Refer to ophthalmology intra-ocular injection of anti-VEGF antibodies.", "Prescribe NSAIDs, provide reassurance and advise patient for better sleep hygiene", "Start high dose steroids", "Refer to ophthalmology for laser therapy", "Refer to optometry for a full eye exam"],
    a: 2, why: "High clinical suspicion of giant cell ateritis, immediate high dose steroid helps prevent vision loss." });

  Q2.sba({ id: "n15-monocular-vision-loss-04", lec: L, ref: "#approach", src: ["new-neuro-Q77"],
    q: "<p>72-year-old male sudden severe painless vision loss OD, onset of symptoms 1.5 hours ago. No progression of vision loss since the onset. · PMHx: HTN · VA - OD: hand motion only; OS: 20/20 · Pupillary reaction · OD – no response to light directly, but does react consensually · OS – direct, but no consensual response · Right relative afferent pupillary defect (RAPD) seen on swinging-flashlight test · Retinal exam: OD - white opacified retina with a cherry-red macular spot · OS - normal</p><p>Which of the following is the most likely diagnosis?</p>",
    options: ["Optic neuritis", "Central retinal artery occlusion", "Giant cell arteritis (temporal arteritis)", "Vitreous hemorrhage"],
    a: 1, why: "The lecture reveals central retinal artery occlusion (CRAO), \"a true ophthalmic emergency\". Sudden, severe, painless loss in one eye with a right RAPD, and the fundus shows the white opacified retina with a cherry-red macular spot. A optic neuritis is a young woman with a swollen optic disc and a clear fundus otherwise; this retina is white, not the disc swollen. giant cell arteritis shows a swollen optic disc with flame-shaped hemorrhages, with headache, jaw pain and weight loss; none are given. vitreous hemorrhage comes from proliferative diabetic retinopathy; he has hypertension, not diabetes, and the retina is seen clearly. Management in the lecture: compress the eye with the heel of the hand (10 seconds on, 10 seconds off, for 5 minutes) to try to dislodge the embolus, emergent referral to ophthalmology, and look for the source (carotid atheroma, cardiac valvular disease)." });

  Q2.sba({ id: "n15-monocular-vision-loss-05", lec: L, ref: "#approach", src: ["new-neuro-Q78"],
    q: "<p>30-year-old female experiences a sudden painless vision loss OS. · VA: OD 20/20; OS 20/100. · Left RAPD. · Anterior segment examination is normal. Clear red reflex OU. · Retinal exam: optic nerve swelling OS.</p><p>Which of the following is the most likely diagnosis?</p>",
    options: ["Retinal detachment", "Giant cell arteritis", "Central retinal artery occlusion", "Optic neuritis"],
    a: 3, why: "The lecture reveals optic neuritis: \"sudden reduced acuity with clear ocular media, RAPD, and swollen optic disc in a healthy young woman\". Next: neuro-ophthalmology consultation, possibly MRI and IV corticosteroids, and neurology to rule out multiple sclerosis. A retinal detachment brings flashes, floaters and a curtain, and the disc is not swollen. giant cell arteritis also swells the disc with an RAPD, but in an older patient with headache, jaw claudication and scalp tenderness. central retinal artery occlusion gives a white retina with a cherry-red spot, not a swollen disc." });

  // flag: the lecture reads "a inferior visual field loss" (an inferior). Copied as written.
  Q2.sba({ id: "n15-monocular-vision-loss-06", lec: L, ref: "#approach", src: ["new-neuro-Q79"],
    q: "<p>67-year-old male noticing a sudden painless vision loss OD. · Associated symptoms: right-sided headache, fatigue, pain chewing food at dinner, painful to lay his head on the pillow or even comb his hair. He reports an unintentional weight loss and a 2-month history of shoulder pain. · P/E: VA: OD 20/80; OS 20/30. Right RAPD. · Visual field testing demonstrates a inferior visual field loss in the right eye; the left eye is normal. · Dilated retinal exam shows a swollen optic disc with flame-shaped hemorrhages.</p><p>Which of the following is the most likely diagnosis?</p>",
    options: ["Giant cell arteritis", "Optic neuritis", "Central retinal artery occlusion", "Retinal detachment"],
    a: 0, why: "The lecture reveals giant cell arteritis (GCA), an ophthalmic emergency. New headache, jaw claudication (pain chewing), scalp tenderness (combing his hair, lying on the pillow), weight loss and shoulder pain (polymyalgia rheumatica), with a swollen disc, flame-shaped hemorrhages and an RAPD. optic neuritis also swells the disc, but in a healthy young woman with none of these systemic symptoms. central retinal artery occlusion shows a white retina with a cherry-red spot. retinal detachment brings flashes, floaters and a curtain, with no disc swelling. Next: ESR and CRP immediately (ESR usually > 60 mm/hour); with visual symptoms, IV methylprednisolone 1 g daily for 3 days at once (without visual symptoms, prednisone 40-60 mg daily); emergent referral for confirmation and temporal artery biopsy." });

  Q2.sba({ id: "n15-monocular-vision-loss-07", lec: L, ref: "#approach", src: ["new-neuro-Q80"],
    q: "<p>A healthy 56-year-old male complains of flashing lights (photopsia), followed by a burst of “floating black dots” and a “curtain” over the vision in his right eye. No pain associated with the vision loss. · P/E: VA OU 20/20 · Visual field testing demonstrated a temporal visual field loss in the right eye.</p><p>Which of the following is the most likely diagnosis?</p>",
    options: ["Vitreous hemorrhage", "Central retinal artery occlusion", "Retinal detachment", "Optic neuritis"],
    a: 2, why: "The lecture reveals retinal detachment: new floaters (red cells in the vitreous from a retinal tear), flashing lights (the retina tearing or detaching) and peripheral field loss. Acuity can stay 20/20. It is usually not visible on direct ophthalmoscopy, so refer to ophthalmology for prompt evaluation. A vitreous hemorrhage in the lecture is a diabetic with proliferative retinopathy and acuity down to hand motion; he is healthy with normal acuity. central retinal artery occlusion is sudden severe loss of acuity with an RAPD, not flashes and a curtain. optic neuritis reduces acuity, gives an RAPD and swells the disc." });

  Q2.sba({ id: "n15-monocular-vision-loss-08", lec: L, ref: "#approach", src: ["new-neuro-Q81"],
    q: "<p>74-year-old female with painless acute vision loss in the left eye · PMHx: T2DM (diagnosed 30 years ago); last HbA1c 8.0% · POcHx: Cataract surgery OU but otherwise, no other eye surgeries · P/E: VA 20/20 OD, hand motion OS. IOP normal.</p><p>Which of the following is the most likely diagnosis?</p>",
    options: ["Retinal detachment", "Vitreous hemorrhage", "Central retinal artery occlusion", "Giant cell arteritis"],
    a: 1, why: "The lecture reveals vitreous hemorrhage due to diabetic retinopathy: 30 years of type 2 diabetes with an HbA1c of 8.0% → diabetic retinopathy → proliferative diabetic retinopathy (fragile new vessels that bleed easily) → vitreous hemorrhage. Management: pan-retinal photocoagulation (laser) by a retina specialist. A retinal detachment announces itself with flashes, floaters and a curtain, often with normal acuity. central retinal artery occlusion is the lecture's hypertensive patient with an RAPD and a white retina with a cherry-red spot. giant cell arteritis comes with headache, jaw claudication and scalp tenderness. The lecture give no fundus finding for this case; the diagnosis rests on the diabetic history. Her past cataract surgery explains why the lens is not the cause." });

  Q2.sba({ id: "n15-monocular-vision-loss-09", lec: L, ref: "#approach", src: ["workbook-neuro-Q109"],
    q: "Which of the following is not a class of glaucoma medication?",
    options: ["Alpha 2 agonist", "Alpha 2 antagonist", "Beta blocker", "Prostaglandin analogues", "Carbonic anhydrase inhibitors"],
    a: 1, why: "The 5 general classes of glaucoma medication are: beta blockers, alpha receptor AGONISTS, miotics, prostaglandin analogues, and carbonic anhydrase inhibitors. Antagonists are not among them — the question turns on the single word." });

  Q2.sba({ id: "n15-monocular-vision-loss-10", lec: L, ref: "#approach", src: ["workbook-neuro-Q110"],
    q: "A 67-year-old man visits his ophthalmologist for his routine follow up of his diabetic retinopathy. This year, you are suspicious he has progressed from non-proliferative diabetic retinopathy to proliferative diabetic retinopathy. Which of the following seen on examination would make you suspicious of this progression?",
    options: ["Intraretinal hemorrhages", "Cotton wool spots", "Disc neovascularization", "Dot blot hemorrhages", "Macular edema"],
    a: 2, why: "The hallmark of proliferative diabetic retinopathy is the formation of new vessels. Everything else listed can appear in non-proliferative diabetic retinopathy — only neovascularization marks the transition." });

  Q2.sba({ id: "n15-monocular-vision-loss-11", lec: L, ref: "#approach", src: ["workbook-neuro-Q115"],
    q: "What is the (soft) upper limit for a normal cup to disc ratio?",
    options: ["0.4", "0.5", "0.6", "0.7", "0.8"],
    a: 1, why: "0.5. Although any C/D ratio can be found in a healthy eye, a range of 0.3 to 0.5 is typically considered normal — which is why the stem says \"soft\" limit." });

  Q2.sba({ id: "n15-monocular-vision-loss-12", lec: L, ref: "#approach", src: ["workbook-neuro-Q116"],
    q: "The leading cause of irreversible blindness in adults over 52 years old is:",
    options: ["Macular degeneration", "Cataracts", "Acute angle closure glaucoma", "Primary open angle glaucoma", "Diabetic retinopathy"],
    a: 0, why: "The operative word is irreversible: cataracts can be reversed surgically, whereas the course of macular degeneration can only be slowed — with anti-VEGF injections for \"wet\" macular degeneration and antioxidants for \"dry\"." });

  Q2.sba({ id: "n15-monocular-vision-loss-13", lec: L, ref: "#approach", src: ["workbook-neuro-Q9"],
    q: "Macular degeneration leads to which of the following vision changes?",
    options: ["Blurring of the entire visual field", "Development of tunnel vision", "Loss of peripheral vision", "Inability to detect motion", "Impairment of central vision"],
    a: 4, why: "The macula is the area in the centre of the retina that includes the fovea and is responsible for central vision, so degeneration there makes reading difficult or impossible. Motion detection is preserved, because the peripheral rods still work — which rules out “Inability to detect motion”. The other options are the other diseases' signatures: Blurring of the entire field → cataracts , from abnormal protein deposits Tunnel vision / loss of peripheral vision → glaucoma , because the large ganglion cells from the peripheral retina are the first damaged when high pressure compresses the optic nerve" });

})();
