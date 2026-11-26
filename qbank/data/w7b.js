/* Week 7 · Musculoskeletal, second batch (2026-11-12). Adapted from the class qbank (src = their id) unless null. */
(function () {
  const IA = "w7-intro-msk-anatomy", MB = "w7-mechanical-back-neck-pain", NM = "w7-non-mechanical-back-neck-pain",
        UE = "w7-proximal-upper-extremity";

  /* ---------------------------------------------------- 7.1 Intro to MSK anatomy */
  qb(IA, "#objectives", ["workbook-msk-Q68", "Workbook · MSK"],
    "A carpenter loses grip strength after a hand injury, can no longer use his tools, and has to give up his trade. Which three terms frame his MSK functional history, in that order?",
    ["Impairment, disability, handicap", "Injury, disability, treatment", "Impairment, injury, residual symptoms", "Injury, handicap, residual symptoms", "Disability, impairment, prognosis"],
    0,
    "The WHO triad: <b>impairment</b> is the lost function (grip), <b>disability</b> is the activity he can't do (using tools), <b>handicap</b> is the role he loses (his trade). You can have an impairment with no disability.");

  qb(IA, "#bony-terms", ["workbook-msk-Q77", "Workbook · MSK"],
    "Moving from the middle of a child's femur toward the knee, which order do you pass through?",
    ["Diaphysis, metaphysis, growth plate, epiphysis", "Epiphysis, growth plate, metaphysis, diaphysis", "Metaphysis, diaphysis, growth plate, epiphysis", "Diaphysis, growth plate, metaphysis, epiphysis", "Diaphysis, epiphysis, growth plate, metaphysis"],
    0,
    "Shaft (<b>diaphysis</b>) → flare (<b>metaphysis</b>) → <b>growth plate</b> → <b>epiphysis</b> under the articular cartilage. The same words name fractures: diaphyseal, metaphyseal, intra-articular.");

  qb(IA, "#skeleton", ["workbook-msk-Q75", "Workbook · MSK"],
    "Bone is constantly remodelled by one cell type laying down matrix and another resorbing it. What are these cells, and what is the pair called?",
    ["Osteoblasts build, osteoclasts resorb; the basic multicellular unit", "Osteoclasts build, osteoblasts resorb; the basic multicellular unit", "Osteoblasts build, osteoclasts resorb; the osteoid unit", "Osteocytes build, osteoclasts resorb; the Haversian unit", "Osteoclasts build, osteocytes resorb; the osteoid unit"],
    0,
    "<b>Osteoblasts</b> build (and become osteocytes once buried in matrix), <b>osteoclasts</b> resorb; together they are the <b>basic multicellular unit</b>.");

  qb(IA, "#joints", ["new-msk-Q1", "Case-based learning"],
    "Gord, 50, has had aching pain in both knees for a year, worse on stairs and after running, lasting minutes to hours and settling with rest. There was no injury and no swelling or redness. Most likely diagnosis?",
    ["Osteoarthritis", "Gout", "Rheumatoid arthritis", "Septic arthritis", "Reactive arthritis"],
    0,
    "The <b>degenerative</b> pattern: gradual onset over months, pain with use and better with rest, no inflammation, and the other knee following. Inflammatory pain is the reverse (constant, swollen, red, stiff after rest).");

  qb(IA, "#joints", ["new-msk-Q2", "Case-based learning"],
    "Raj, 50, has had 4 days of severe, constant pain in one knee. It is swollen and red, he can't bear the sheet touching it, and he had the same thing a year ago that settled on its own. Most likely diagnosis?",
    ["Gout", "Osteoarthritis", "Rheumatoid arthritis", "Patellofemoral pain", "Meniscal tear"],
    0,
    "The <b>inflammatory</b> pattern: acute, constant, red, swollen, exquisitely tender, and recurrent episodes that resolve between attacks are classic <b>gout</b>. A first hot joint still needs aspiration to rule out sepsis.");

  qb(IA, "#contractions", ["new-msk-Q3", "Case-based learning"],
    "A 30-year-old soccer player suddenly can't lift his foot after a tackle. The dorsum of the foot is tender and resisted dorsiflexion is painful. Sensation is normal. Most likely cause?",
    ["Tibialis anterior tendon rupture", "L5 radiculopathy", "Common peroneal nerve palsy at the knee", "Lumbosacral plexus injury", "Sciatic nerve injury"],
    0,
    "A <b>muscle or tendon</b> cause of weakness is painful at the site, acute, and has <b>no sensory loss</b>. Nerve and root lesions bring sensory change in their own territory.");

  qb(IA, "#spinal-nerve", ["new-msk-Q4", "Case-based learning"],
    "The day after a long laparoscopic cholecystectomy, a 60-year-old can't lift her foot. She has numbness over the lateral leg, tenderness at the fibular head, and no back pain. Most likely cause?",
    ["Common peroneal nerve palsy", "Tibialis anterior tendon rupture", "L5 radiculopathy", "Lumbosacral plexus injury", "Deep vein thrombosis"],
    0,
    "Pressure on the <b>common peroneal nerve</b> where it wraps the <b>fibular head</b> (positioning in theatre, casts, crossed legs) gives foot drop with sensory loss in its territory and no back pain.");

  qb(IA, "#dermatomes", ["new-msk-Q5", "Case-based learning"],
    "After lifting and twisting with a heavy box, a 45-year-old has pain from the back down to the toes, numbness of the lateral leg and dorsum of the foot, and weak dorsiflexion. Most likely cause?",
    ["L5 radiculopathy", "Common peroneal nerve palsy", "Tibialis anterior tendon rupture", "S1 radiculopathy", "Lumbosacral plexus injury"],
    0,
    "Pain radiating <b>from the back</b> with numbness over the <b>L5 dermatome</b> (lateral leg and dorsal foot) after lifting is a disc herniation on the L5 root. A peroneal palsy doesn't cause back pain.");

  /* ---------------------------------------------------- 7.2 Mechanical back & neck pain */
  qb(MB, "#mechanical", ["module-msk-Q24", "Case-based learning"],
    "Kyle, 28, a construction worker, has 4 weeks of low back pain that began after lifting at work. It is worst at night, and he has had a low-grade fever for several days with no other source. What next?",
    ["Arrange imaging and bloodwork", "Reassure him that most back pain settles", "Refer to physiotherapy", "Regular acetaminophen and review in a week", "A short course of bed rest"],
    0,
    "<b>Fever and night pain</b> are infectious and neoplastic red flags, and red flags are the indication to image. The lifting story doesn't cancel them.");

  qb(MB, "#muscle-pain", ["module-msk-Q29", "Case-based learning"],
    "Arthur, 72, has 5 weeks of severe mechanical low back pain with no red flags. He hasn't tried any treatment yet. What do you suggest first?",
    ["Physiotherapy and staying active", "Codeine for a month", "A facet joint injection", "Referral to a spine surgeon now", "An MRI before deciding"],
    0,
    "<b>Physio</b> is the mainstay of mechanical pain, alongside acetaminophen and NSAIDs. Injections come after a failed trial of therapy; opioids are avoided where possible.");

  qb(MB, "#disc", ["hippo-msk-Q2", "HippoNotes"],
    "MRI shows a left paracentral disc herniation at L5–S1 in a patient with pain down the back of the left thigh. Which root is most likely compressed?",
    ["S1", "L5", "L4", "S2", "L3"],
    0,
    "A <b>paracentral</b> lumbar herniation (the usual kind) catches the <b>traversing root of the level below</b>: L5–S1 → S1. Only a far-lateral herniation catches the exiting root (L5).");

  qb(MB, "#imaging", ["new-msk-Q68", "Case-based learning"],
    "Nadia, 45, has 2 weeks of severe low back pain radiating to the right shin after lifting, with tingling over the dorsal foot and mild weakness of toe extension. No red flags. What is the best initial plan?",
    ["Stay active, physiotherapy and an NSAID", "Lumbar MRI before starting treatment", "A week of bed rest and a short opioid course", "Referral for discectomy", "An epidural steroid injection now"],
    0,
    "Without red flags, radiculopathy starts with the same conservative plan as mechanical pain: <b>education, keep moving, physio, then analgesics</b>. Most improve on their own; MRI is for red flags, progression or a failed trial.");

  qb(MB, "#why", ["new-msk-Q71", "Case-based learning"],
    "Don, 61, a smoker, has 6 months of deep aching back pain that a clinic labelled mechanical. On direct questioning he has had intermittent blood in his urine for 4 months and drenching night sweats. What is the next step?",
    ["Urinalysis and a renal ultrasound", "A repeat lumbar spine x-ray", "Physiotherapy and continued analgesia", "Reassure and reassess in 6 weeks", "An MRI of the lumbar spine"],
    0,
    "Hematuria (a <b>visceral</b> source) and night sweats (<b>neoplastic</b>) are red flags that point outside the spine. Look for the source: here, a renal mass turned out to be renal cell carcinoma.");

  qb(MB, "#why", ["new-msk-Q106", "Case-based learning"],
    "A 42-year-old has 3 weeks of spasms of severe mid-thoracic pain radiating to the right shoulder and right upper abdomen, with nausea. T 38.4, HR 110. Her spine and shoulder exam are normal; she has right upper quadrant tenderness with guarding. Most likely source?",
    ["An abdominal source referring pain to the back", "Mechanical thoracic paraspinal pain", "A rotator cuff problem referring to the back", "Vertebral osteomyelitis", "Thoracic disc herniation"],
    0,
    "The first step for back pain is to <b>exclude non-spinal causes</b>. A normal spine with fever and RUQ peritonism points to the gallbladder, which refers to the right shoulder and back.");

  qb(MB, "#facet", ["new-msk-Q109", "Case-based learning"],
    "A 43-year-old painter has years of neck pain that's worse looking up, sometimes spreading across the shoulder, with occasional headaches. Neuro exam and Spurling's are normal; she is tender over the right facets. Diagnosis and plan?",
    ["Facet-mediated neck pain; education, activity and physio", "Cervical radiculopathy; MRI and an urgent surgical referral", "Cervical myelopathy; urgent MRI", "Rotator cuff tendinopathy; subacromial injection", "Whiplash-associated disorder; a soft collar"],
    0,
    "<b>Worse with extension</b>, axial, tender facets and a normal neuro exam is facet pain, one of the mechanical pain generators. It's treated conservatively; no imaging without red flags.");

  qb(MB, "#muscle-pain", ["new-msk-Q117", "Case-based learning"],
    "A 38-year-old labourer has 8 days of mechanical low back pain with no red flags and has spent the week in bed. How long should he stay off work?",
    ["As little as possible, on modified duties", "Until the pain has gone completely", "Two more weeks of strict bed rest", "Six weeks off, until imaging can be justified", "Until a physiotherapist clears him"],
    0,
    "<b>Keep moving</b>: bed rest slows recovery. Relative rest only from aggravating tasks, with an early return on modified duties.");

  qb(MB, "#regional", ["new-msk-Q148", "Case-based learning"],
    "A 32-year-old has 8 weeks of right low back and buttock pain, worse lying flat. Her only medication is a prenatal vitamin, and she stopped smoking and drinking 6 months ago. What do you most need to ask?",
    ["Whether she is pregnant", "Her family history of colon cancer", "Recent travel", "Past sexually transmitted infections", "Whether she has had a back x-ray"],
    0,
    "The prenatal vitamin and lifestyle change are the clues: she is <b>28 weeks pregnant</b>. Pregnancy changes the differential (sacroiliac pain) and rules out x-rays, injections and many drugs.");

  qb(MB, "#regional", ["new-msk-Q149", "Case-based learning"],
    "At 28 weeks pregnant, a woman has buttock pain with tenderness over the posterior superior iliac spine, a positive FABER test, no groin pain and a normal neuro screen. Most likely diagnosis?",
    ["Sacroiliac joint dysfunction", "Intra-articular hip pathology", "Lumbar radiculopathy", "Gluteal tendinopathy", "Piriformis syndrome"],
    0,
    "Ligament laxity in <b>pregnancy</b> loads the <b>sacroiliac joint</b>: posterior pelvic pain, PSIS tenderness, FABER positive. Hip joint pain is felt in the groin.");

  qb(MB, "#regional", ["new-msk-Q150", "Case-based learning"],
    "How would you manage sacroiliac joint pain at 28 weeks of pregnancy?",
    ["Education, physio and a sacroiliac belt", "Full-dose NSAIDs until delivery", "A fluoroscopic sacroiliac steroid injection", "Pelvic and lumbar MRI before treating", "Bed rest until delivery"],
    0,
    "Conservative care: <b>education, physio, positioning and an SI belt</b>. NSAIDs are questionable in pregnancy and injections are put off; it should settle after delivery.");

  /* ---------------------------------------------------- 7.3 Non-mechanical back & neck pain */
  qb(NM, "#myelopathy", ["module-msk-Q37", "Case-based learning"],
    "Ruth, 73, has 3 months of neck pain radiating to her right thumb and index finger. She keeps dropping dishes, and has new urinary incontinence with a negative urine culture. What do you order?",
    ["MRI of the cervical spine", "Cervical x-ray with flexion–extension views", "Repeat urinalysis and culture", "X-ray of the right hand", "Acetaminophen and review in 4 weeks"],
    0,
    "Neck pain plus <b>lost dexterity</b> and <b>bladder change</b> is cervical myelopathy until proven otherwise. MRI shows the cord; x-rays don't.");

  qb(NM, "#which-root", ["new-msk-Q66", "Case-based learning"],
    "Pain radiates from the back to the right shin with tingling over the lateral leg and dorsal foot, and weakness of ankle dorsiflexion and great toe extension. Which root?",
    ["L5", "L4", "S1", "L3", "S2"],
    0,
    "<b>L5</b>: lateral leg and dorsum of the foot, dorsiflexion and toe extension, no reliable reflex. <b>S1</b> is the lateral foot and sole, plantarflexion and the ankle jerk; <b>L4</b> is the medial leg and the knee jerk.");

  qb(NM, "#levels", ["new-msk-Q67", "Case-based learning"],
    "A patient has an L5 radiculopathy from a typical paracentral disc herniation. Which disc level is most likely involved?",
    ["L4–L5", "L5–S1", "L3–L4", "L2–L3", "L1–L2"],
    0,
    "Lumbar roots exit <b>below</b> their vertebra, so a paracentral disc catches the traversing root of the lower level: <b>L4–L5 disc → L5 root</b>.");

  qb(NM, "#centre", ["new-msk-Q70", "Case-based learning"],
    "In clinic, a woman whose back 'went out' yesterday now has pain down both legs, urinary dribbling, numbness when she wipes, weak dorsiflexion in both feet and reduced anal tone. What do you do?",
    ["ED now, and call spine surgery", "Urine culture and an antibiotic", "Outpatient lumbar MRI within 6 weeks", "An oral opioid and review in a week", "Physiotherapy and a back brace"],
    0,
    "<b>Cauda equina syndrome</b> is a surgical emergency: urgent MRI and decompression, ideally within 48 hours. Call ahead. Dribbling is overflow from retention, not a UTI.");

  qb(NM, "#myelopathy", ["new-msk-Q74", "Case-based learning"],
    "A man with cervical cord compression at C5–C6 has reduced biceps and brachioradialis reflexes, but brisk knee jerks, increased leg tone and upgoing toes. How is this pattern explained?",
    ["Root signs at the level of the lesion, cord signs below it", "A peripheral neuropathy in all four limbs", "Two separate lesions, one in the neck and one in the lumbar spine", "A primary muscle disease of the shoulder girdle", "Bilateral C5–C6 radiculopathy alone"],
    0,
    "<b>Lower motor neuron at the level, upper motor neuron below.</b> The compressed roots behave like a radiculopathy; the compressed cord gives hyperreflexia, spasticity and Babinski signs further down.");

  qb(NM, "#cord", ["new-msk-Q75", "Case-based learning"],
    "A 73-year-old with diabetes has weeks of neck pain, malaise and flushing, then numb hands, weak arms, incontinence and an unsteady gait. MRI shows a cervical epidural abscess compressing the cord. Management?",
    ["IV antibiotics plus urgent surgical drainage", "Oral antibiotics and review in two weeks", "A soft collar and physiotherapy", "An epidural steroid injection at the level", "IV antibiotics alone and repeat MRI in 6 weeks"],
    0,
    "Anything that takes up space can compress the cord. An <b>epidural abscess with cord signs</b> needs antibiotics <b>and</b> surgical drainage urgently.");

  qb(NM, "#approach", ["new-msk-Q103", "Case-based learning"],
    "A 69-year-old with sudden back pain has had a weak urinary stream and nocturia for years from known BPH. He denies new numbness, including in the saddle area. How do you interpret his urinary symptoms?",
    ["Chronic symptoms explained by his BPH", "A new red flag for cauda equina syndrome", "A visceral red flag needing urgent imaging", "An early sign of cord compression", "Evidence of urinary tract infection"],
    0,
    "Neurologic red flags are <b>new</b> retention, incontinence or saddle anaesthesia. Long-standing symptoms with an explanation aren't. The rest of his story still matters.");

  qb(NM, "#approach", ["new-msk-Q104", "Case-based learning"],
    "A 69-year-old with sudden back pain has had 6 months of night aches, weight loss and anemia, and his father had prostate cancer. Which exam best targets the red flag his history raises most?",
    ["Rectal exam, lymph nodes, liver and spleen, and bone tenderness", "Spinal percussion, heart murmurs and injection marks", "Sacroiliac tenderness, the Schober test and chest expansion", "Peripheral pulses and blood pressure in both arms", "Straight leg raise and lower-limb reflexes"],
    0,
    "<b>Cancer</b> is the red flag: look for the primary or its spread (prostate, nodes, organomegaly for myeloma or lymphoma, bone tenderness). The other options target infection, inflammation, vascular and root causes.");

  qb(NM, "#radic-management", ["new-msk-Q112", "Case-based learning"],
    "A 43-year-old has a right C6 radiculopathy with mild weakness and no red flags, and is starting conservative care. What do you tell her about prognosis and surgery?",
    ["Likely to improve; surgery only if it fails or worsens", "Poor without surgery, since she already has weakness", "Surgery if an MRI shows any herniated disc at that level", "Her lost reflexes mean she needs surgery now", "She should avoid physiotherapy until the MRI"],
    0,
    "Most radiculopathies <b>improve with conservative care</b>. Decompression is for symptoms refractory to an adequate trial, a <b>progressive or severe</b> deficit, or a red flag condition.");

  /* ---------------------------------------------------- 7.4 Proximal upper extremity */
  qb(UE, "#bones", ["workbook-msk-Q70", "Workbook · MSK"],
    "Which part of the proximal humerus is the common fracture site in older adults, and where is it?",
    ["The surgical neck, distal to the tubercles", "The anatomical neck, distal to the tubercles", "The surgical neck, proximal to the tubercles", "The anatomical neck, at the deltoid tuberosity", "The greater tubercle, at the bicipital groove"],
    0,
    "The <b>anatomical neck</b> is just below the articular head; the <b>surgical neck</b> is below the tubercles and is the one that breaks (hence the name). The axillary nerve wraps around it.");

  qb(UE, "#instability", ["workbook-msk-Q76", "Workbook · MSK"],
    "A swimmer says her shoulder partly slips out of the socket when she reaches overhead, then clunks back in by itself. What is this called?",
    ["Subluxation", "Dislocation", "Apprehension", "Impingement", "Adhesive capsulitis"],
    0,
    "<b>Subluxation</b> is partial, incomplete loss of contact. <b>Dislocation</b> is complete separation; <b>apprehension</b> is the fear that it will happen.");

  qb(UE, "#ac-problems", ["new-msk-Q6", "Case-based learning"],
    "Pete, 47, a rower, fell onto his shoulder. The AC joint is tender, and x-ray shows only mild upward displacement of the clavicle. Management?",
    ["Education, ice, a sling and early motion", "Surgical stabilisation of the AC joint", "An inferior capsular shift", "Arthroscopic capsular release", "Immobilisation in a sling for 3 months"],
    0,
    "AC separations <b>types I–III</b> are treated conservatively: sling for comfort, analgesia, ice and <b>early exercises</b>. Types IV–V, with marked displacement, go to surgery.");

  qb(UE, "#ac-problems", ["new-msk-Q7", "Case-based learning"],
    "After a high-speed bike crash, a 40-year-old's x-rays show the clavicle displaced far above and behind the acromion. Management?",
    ["Referral for surgical AC joint repair", "Education, ice, a sling and early exercises", "Physiotherapy to improve muscle control", "Intra-articular steroid injection", "Closed reduction in the emergency department"],
    0,
    "Grading is by <b>displacement</b>. Severe separations (<b>types IV–V</b>) need operative fixation; types I–III do well without.");

  qb(UE, "#instability", ["new-msk-Q8", "Case-based learning"],
    "An 18-year-old hockey player's x-ray confirms an anterior shoulder dislocation. What is the right sequence?",
    ["Analgesia, reduce, recheck nerves, then x-ray", "Closed reduction, then x-ray only if the nerve exam changes", "Labral repair first, then closed reduction", "Sling, ice and early exercises without reduction", "MRI before any attempt at reduction"],
    0,
    "<b>Safety first</b>: monitors, analgesia or sedation, manipulation, then <b>re-examine the neurovascular status</b> (axillary nerve) and confirm with a post-reduction film.");

  qb(UE, "#instability", ["new-msk-Q98", "Case-based learning"],
    "After reduction of an anterior shoulder dislocation, a 22-year-old has numbness over the lateral shoulder and weak abduction; everything else is normal. Which nerve is injured?",
    ["Axillary nerve", "Suprascapular nerve", "Musculocutaneous nerve", "Radial nerve", "Long thoracic nerve"],
    0,
    "The <b>axillary nerve</b> wraps the surgical neck and is the nerve most often hurt in dislocation: the 'sergeant's patch' of numbness and weak deltoid.");

  qb(UE, "#instability", ["new-msk-Q143", "Case-based learning"],
    "A 22-year-old contact athlete has had his first traumatic anterior dislocation reduced. What is his main risk and what does it mean?",
    ["High recurrence risk; refer for possible labral repair", "Low recurrence risk because it was traumatic", "High rotator cuff tear risk; MRI before discharge", "Recurrence is rare; physio alone is always enough", "High risk of frozen shoulder; start early stretching"],
    0,
    "<b>Young age</b> is the strongest predictor of re-dislocation, so young or recurrent dislocators are often offered <b>capsulolabral repair</b>. Cuff tears are the risk in older patients.");

  qb(UE, "#bones", ["new-msk-Q120", "Case-based learning"],
    "A week after a humeral shaft fracture, a 17-year-old has a wrist drop, can't extend his fingers, and has numbness over the back of the thumb. Which nerve, and why?",
    ["Radial nerve, injured in the spiral groove", "Axillary nerve, injured at the surgical neck", "Median nerve, injured at the elbow", "Ulnar nerve, injured behind the medial epicondyle", "C7 root, stretched in the tackle"],
    0,
    "The <b>radial nerve</b> runs in the <b>spiral (radial) groove</b> of the mid-shaft: shaft fracture → wrist and finger drop with dorsal first web space numbness.");
})();
