/* msk-w10: bundled from qbank/data/v2/src/ by qbank/tools/bundle_v2.py. Edit the src files, not this one. */

/* 10.1 Lower Limb Radiology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-lower-limb-radiology";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q271, new-msk-Q273
  Q2.sata({ id: "m10-lower-limb-radiology-01", lec: L, ref: "#basics", src: ["hippo-msk-Q37"],
    q: "Why is it important to have multiple Xray views when assessing a fracture? (select all that apply)",
    options: ["To pick up microfractures that may only be seen in one view", "To differentiate between a transverse and linear fracture", "To assess whether an oblique fracture is actually a spiral fracture", "To check whether tendons are involved in an avulsion fracture", "To confirm a rotational fracture"],
    a: [0, 2, 4], why: "Some microfractures may only be seen in one view. A transverse and linear fracture are very different, and can be differentiated from a single view. A spiral fracture may look like an oblique fracture in one view, so it is important to obtain another view to differentiate the two. Tendons cannot be seen well on Xrays. Rotational fractures usually need two views to look at joints proximally and distally to interpret the degree and type of rotation." });

  Q2.sba({ id: "m10-lower-limb-radiology-02", lec: L, ref: "#basics",
    q: "Aiden, 24, twisted his knee skiing. The lateral x-ray shows a horizontal fat-fluid level in the suprapatellar recess, but no fracture line. How do you read this?",
    options: ["An intra-articular fracture is present even though no line is visible", "A simple effusion from a sprain", "Normal fat pad appearance", "Septic arthritis until proven otherwise", "Patellar tendon rupture"],
    a: 0, why: "A fat-fluid level (lipohemarthrosis) means marrow fat has leaked into the joint, and marrow fat only escapes through a break in the bone: an intra-articular fracture is there whether or not you can see its line. The next step is CT or careful further views, not reassurance." });

  Q2.sba({ id: "m10-lower-limb-radiology-03", lec: L, ref: "#basics",
    q: "On an AP pelvis after a fall, Greta's right side shows a step in Shenton's line; the left is smooth. What does the broken line indicate?",
    options: ["A femoral neck fracture", "Osteoarthritis of the hip", "A pubic ramus fracture", "Developmental dysplasia of the hip", "A normal variant of no significance"],
    a: 0, why: "Shenton's line runs smoothly from the inferior border of the superior pubic ramus along the inferomedial femoral neck. A step or break in it after trauma means the femoral neck has lost its normal relationship — a femoral neck fracture — even when the fracture itself is hard to see on the AP view." });

  Q2.sba({ id: "m10-lower-limb-radiology-04", lec: L, ref: "#basics",
    q: "A routine knee film in Jonah, 16, shows a well-corticated separate fragment at the superolateral corner of the patella. He has no pain there. What is it?",
    options: ["A bipartite patella, a normal variant", "An acute patellar fracture", "An osteochondral loose body", "A patellar tumour", "Myositis ossificans"],
    a: 0, why: "A smooth, corticated fragment exactly at the superolateral patella is a bipartite patella — an ossification centre that never fused, present in a few percent of knees and usually symptomless. An acute fracture has sharp, uncorticated edges, hurts, and rarely picks that classic corner." });

  Q2.sba({ id: "m10-lower-limb-radiology-05", lec: L, ref: "#basics",
    q: "Edith, 70, has activity-related knee pain. Her standing film shows narrowing of the medial joint space, whitening of the bone just under it, and small bony spurs at the joint margins. What is the triad?",
    options: ["Osteoarthritis: joint-space narrowing, subchondral sclerosis, marginal osteophytes", "Rheumatoid arthritis: erosions, osteopenia, symmetric narrowing", "Gout: punched-out erosions with overhanging edges", "Septic arthritis: joint destruction and gas", "Osteoporosis: thin cortices and insufficiency fracture"],
    a: 0, why: "Narrowed joint space (lost cartilage), subchondral sclerosis (bone reinforcing under load) and marginal osteophytes are the plain-film triad of osteoarthritis at any joint. Contrast an enthesophyte — new bone where a tendon or ligament attaches — with an osteophyte, which sits at the joint margin." });
})();

/* 10.2 Nerve Injury · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-nerve-injury";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q108, new-msk-Q124, new-msk-Q222, new-msk-Q286, new-msk-Q288
  // note: LETTER REF
  Q2.sba({ id: "m10-nerve-injury-01", lec: L, ref: "#structure", src: ["hippo-msk-Q21"],
    q: "Which of the following statements with regards to neurons and nerve injuries is true?",
    options: ["Endoneurium is the innermost layer of connective tissue within a nerve and it directly surrounds each axon", "Peripheral nerves consist of a single axon wrapped in three layers of connective tissue, which are (from outer to inner most), epineurium, perineurium, and endoneurium.", "Neurotmesis nerve injuries have the ability for spontaneous recovery because the epineurium is still intact, which serves as a path for regenerating fibers to grow along", "Myelin injuries take a relatively longer time to recover than axonal injuries, possessing a recovery rate of 1 inch per month (1mm/day)"],
    a: 0, why: "“Peripheral nerves consist of a single axon wrapped i…” is false, there are many axons contained in a single nerve. “Neurotmesis nerve injuries have the ability for spon…” is false, neurotmesis injuries do not have the ability to spontaneously recover because the epineurium is not intact. “Myelin injuries take a relatively longer time to rec…” is false, axonal injuries are slower with a rate of 1inch/month." });

  Q2.sba({ id: "m10-nerve-injury-02", lec: L, ref: "#structure", src: ["hippo-msk-Q22"],
    q: "Which of the following pathologies is it NOT possible for electrodiagnostic studies (EDX) (included EMG and NCS studies) to detect?",
    options: ["Axonal injuries", "Myelin injuries", "Myopathies", "Central Nervous System Lesions"],
    a: 3, why: "It is not possible for EDX studies to detect CNS pathology like stroke or multiple sclerosis. All the others are possible. NCS can be used to to assess health of myelin sheath and axon while EMG can be used to measure muscle functions in isolation." });

  Q2.sba({ id: "m10-nerve-injury-03", lec: L, ref: "#structure", src: ["hippo-msk-Q29"],
    q: "A 28-year-old woman, gravida 2, para 1, at 24 weeks' gestation comes to the physician for a prenatal visit. She reports dull aching pain and paresthesia over her left hand for the last few weeks. The pain radiates to her shoulder and is worse at night. Her hand feels numb upon waking up in the morning. She has a sister who has multiple sclerosis. Her current medications include iron supplements and a multivitamin. Vital signs are within normal limits. When the wrist is passively held in full flexion, aggravation of paresthesia is perceived immediately. Which of the following is the most likely explanation for this patient's symptoms?",
    options: ["Demylenation of her peripheral nerves", "Cervical radiculopathy", "Median nerve compression", "Lower trunk palsy of the brachial plexus"],
    a: 2, why: "Median nerve compression would be the cause of her symptoms given the clinical picture of carpal tunnel syndrome." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m10-nerve-injury-04", lec: L, ref: "#structure", src: ["module-msk-Q122"],
    q: "While protecting himself during an altercation, a patient receives a knife wound along the medial border of the arm at the level of the elbow. Two weeks later, he still has no sensation along the medial border of the hand, and no clinical contractions of the ulnar innervated muscles abductor digiti minimi and the first doral interosseus. From the list below, what is the most appropriate management at this point?",
    options: ["Follow for 12 weeks to see if there is remyelination", "Refer to a peripheral nerve injury clinic either via PM&R/EMG or Plastics", "Order an ultrasound study to determine if the nerve connective tissue is intact", "Order an MRI to determine if the nerve connective tissue is intact"],
    a: 1, why: "A sharp laceration with complete ulnar sensory and motor loss two weeks on means the nerve is likely transected (neurotmesis). A cut nerve cannot recover across a gap, so watching and waiting wastes the window for surgical repair, and ultrasound or MRI cannot reliably grade the internal connective tissue. Prompt referral to a peripheral nerve injury clinic is the right move." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m10-nerve-injury-05", lec: L, ref: "#structure", src: ["module-msk-Q123"],
    q: "A patient presents with sudden onset unilateral hip adduction and knee extension weakness, although hip flexion and dorsiflexion strength remains normal. Where is the most likely nerve injury?",
    options: ["Obturator nerve", "Femoral nerve", "L3 nerve root", "Obturator and Femoral nerves"],
    a: 2, why: "Weak hip adduction (obturator nerve) plus weak knee extension (femoral nerve) spans two separate peripheral nerves, so a single root lesion is far more likely than two simultaneous nerve palsies. Both muscle groups share L2–L4, and L3 is the common denominator; sparing of hip flexion and ankle dorsiflexion fits a partial single-root lesion." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m10-nerve-injury-06", lec: L, ref: "#structure", src: ["module-msk-Q124"],
    q: "A patient has a tourniquet applied around the arm at the proximal humeral level, and afterwards has a dense wrist drop and sensory loss localized to the superficial radial sensory nerve territory. Otherwise sensation, reflexes, and muscle strength testing is normal. One month after the injury, the needle EMG study of the following muscles do not show any denervation, although the muscles cannot be voluntarily activated: Extensor carpi radialis longus (wrist extension) Extensor digitorum communis (finger extensors) Extensor indicis (index finger extensor) Two months later, the patient has regained full use of the arm as per our prognosis. How did we know this would happen?",
    options: ["There are no abnormalities on the EMG study aside from poor effort; therefore this is likely a conversion disorder or factitious disorder not a true nerve injury.", "The distance from the mid/upper arm to distal forearm is approximately 12 inches, and we know that axon regeneration occurs at the rate of 1 inch/week.", "The compressive mechanism of injury suggests that connective tissue would remain intact.", "EMG testing is consistent with neurapraxia."],
    a: 3, why: "Needle EMG a month in showed no denervation despite paralysis: the axons were intact and the problem was a conduction block at the compression site — neurapraxia from the tourniquet. Blocks from focal demyelination recover fully over weeks to a couple of months, so full recovery was expected. Axon loss would have shown denervation and recovered far more slowly, if at all." });

  // note: LETTER REF
  Q2.sba({ id: "m10-nerve-injury-07", lec: L, ref: "#structure", src: ["new-msk-Q20"],
    q: "Consider case of \"numb thumb\". Pt c/o frequent tingles. Exam shows diminished sensation over thumb.\nTwo items in the DDx should include: (stem copied from the lecture, which answers it straight after; options written for this bank)",
    options: ["Carpal tunnel syndrome and C8 radiculopathy", "Ulnar neuropathy and C6 radiculopathy", "Carpal tunnel syndrome and C6 radiculopathy", "Radial neuropathy and C7 radiculopathy"],
    a: 2, why: "The lecture lists them: 1. Carpal tunnel syndrome (peripheral nerve: the median nerve) and 2. C6 radiculopathy (nerve root). The lecture shows why both fit: the median nerve sensory territory and the C6 dermatome overlap over the thumb. \"Your job is to figure out which Dx fits best\": a mononeuropathy gives a sharp-bordered patch and weakness only in that nerve's muscles (motor to abductor pollicis brevis for the median nerve), a radiculopathy gives a fuzzy-bordered dermatome, neck pain radiating down the arm and myotome weakness (motor to biceps for C6). On the sensory maps in the lecture note, C8 (“Carpal tunnel syndrome and C8 radiculopathy”: and the ulnar nerve (“Ulnar neuropathy and C6 radiculopathy”: cover the little-finger side, not the thumb, and C7 the middle finger; the radial nerve (“Radial neuropathy and C7 radiculopathy”: covers the back of the hand." });

  // note: LETTER REF
  Q2.sba({ id: "m10-nerve-injury-08", lec: L, ref: "#structure", src: ["new-msk-Q21"],
    q: "Onset with horseback riding trauma yesterday: ran into fence with R knee, thrown over and landed on low back; pain. Inability to dorsiflex, extend toes, evert. Plantarflexion, knee flexion weak & painful. Loss of sensation dorsum of foot. On examination: reduced pinprick sensation over the dorsum of the foot, clear borders; hip flexion, knee extension, hip adduction and abduction, plantarflexion and tibialis posterior 4+/5; dorsiflexion, extensor hallucis longus and eversion 0/5; patellar and plantar reflexes intact. Sent for EMG studies. Needle EMG is abnormal in peroneus longus, tibialis anterior and extensor digitorum brevis only; gluteus medius, the tibial-innervated muscles and the paraspinals are normal.\nWhere does weakness come from? (the case assembled from the lecture and its EMG table, leaving out the part that names the diagnosis)",
    options: ["L5 nerve root (L5 radiculopathy)", "Common peroneal nerve, fibular head", "Sciatic nerve in the posterior thigh", "Tibial nerve in the popliteal fossa"],
    a: 1, why: "The lecture names it: common peroneal neuropathy at the fibular head. Only the peroneal muscles (superficial: peroneus longus; deep: tibialis anterior, extensor digitorum brevis) are abnormal, the sensory loss has clear borders, and the reflexes are intact, which is a mononeuropathy: weakness of the muscles that nerve takes care of but not of other muscles from the same root that another nerve manages. An L5 radiculopathy (“L5 nerve root (L5 radiculopathy)”: also catches gluteus medius, tibialis posterior and the paraspinals (the lecture's alternate ending). A sciatic lesion (“Sciatic nerve in the posterior thigh”: would add the hamstrings, including biceps femoris short head, which is normal here. A tibial lesion (“Tibial nerve in the popliteal fossa”: weakens plantarflexion and spares dorsiflexion." });

  // note: LETTER REF
  Q2.sba({ id: "m10-nerve-injury-09", lec: L, ref: "#structure", src: ["new-msk-Q22"],
    q: "The man with the foot drop above. Nerve conduction studies: no responses from the superficial peroneal sensory study or the peroneal motor study. Needle EMG: lots of abnormal spontaneous activity in the peroneal muscles and no recordable voluntary motor units in the peroneal muscles.\nWhat Type of Nerve Injury is It? (stem copied from the lecture heading; options written for this bank)",
    options: ["Neurapraxia: myelin injury only, axon intact", "Neurotmesis: the whole nerve has been cut", "Axonotmesis: the epineurium is still intact", "Axonal injury, grade not yet known"],
    a: 3, why: "The lecture: \"This is an AXONAL INJURY. Can't say yet if axonotmetic or neurotmetic (would need to wait and see if it recovers spontaneously).\" Dx: common peroneal axonopathy at the fibular head. Spontaneous activity at rest is denervation, which a myelin-only injury (“Neurapraxia: myelin injury only, axon intact”: does not produce (denervated muscle does not behave normally at rest). Neurotmesis (“Neurotmesis: the whole nerve has been cut”: and axonotmesis (“Axonotmesis: the epineurium is still intact”: both cut the axon; what separates them is whether the epineurium is intact, and the studies cannot see that yet, only time can." });

  // note: LETTER REF
  Q2.sba({ id: "m10-nerve-injury-10", lec: L, ref: "#structure", src: ["new-msk-Q23"],
    q: "Onset with horseback riding trauma yesterday: ran into fence with R knee, thrown over and landed on low back; pain. Inability to dorsiflex, extend toes, evert. Plantarflexion, knee flexion weak & painful. Loss of sensation dorsum of foot. On examination: reduced pinprick sensation over the dorsum of the foot, clear borders; hip flexion, knee extension, hip adduction and abduction, plantarflexion and tibialis posterior 4+/5; dorsiflexion, extensor hallucis longus and eversion 0/5; patellar and plantar reflexes intact. Sent for EMG studies. This time needle EMG is abnormal in gluteus medius, peroneus longus, tibialis anterior, extensor digitorum brevis, semimembranosus, tibialis posterior and the lumbar paraspinals.\nWhere does weakness come from? (the lecture's \"Case: Alternate Ending\"; stem copied from the lecture, leaving out the box that names the diagnosis)",
    options: ["L5 nerve root (L5 radiculopathy)", "Common peroneal nerve, fibular head", "Sciatic nerve in the posterior thigh", "Superior gluteal nerve at the hip"],
    a: 0, why: "The lecture names it: L5 radiculopathy. The abnormal muscles cross several named nerves (superior gluteal, common peroneal, tibial, and the sciatic branch to semimembranosus) but share one root, and the paraspinals, supplied by the posterior primary rami, are abnormal too: a myotome, not a nerve. A common peroneal lesion (“Common peroneal nerve, fibular head”: would leave gluteus medius, tibialis posterior and the paraspinals normal. A sciatic lesion (“Sciatic nerve in the posterior thigh”: cannot explain gluteus medius or the paraspinals. A superior gluteal lesion (“Superior gluteal nerve at the hip”: would not weaken the leg muscles." });

  // flag: Built from the Schulich Reviews high-yield slide on nerve injury classification; checked against the upper-year note 03 - Nerve Injury.
  Q2.sba({ id: "m10-nerve-injury-11", lec: L, ref: "#structure", src: ["reviews-msk-Q31"],
    q: "A 25-year-old man wakes with a wrist drop after falling asleep with his arm hooked over a chair. The nerve was compressed but not cut. Which type of injury is this and what is the expected course?",
    options: ["Neurapraxia; recovery over 6-12 weeks", "Axonotmesis; regrowth over many months", "Neurotmesis; no spontaneous recovery", "Axonotmesis; recovery only with surgery", "Neurotmesis; recovery over 6-12 weeks"],
    a: 0, why: "Compression that damages myelin with the axon intact is neurapraxia: slowed conduction, temporary, typically resolving in 6-12 weeks (radial nerve \"Saturday night\" palsy). Axonotmesis (crush/stretch) loses the axon, which regrows about 1 inch per month. Neurotmesis (cut) disrupts the epineurium and cannot recover without surgery." });

  Q2.sba({ id: "m10-nerve-injury-12", lec: L, ref: "#structure", src: ["workbook-msk-Q11"],
    q: "Neuropathic pain is:",
    options: ["Pain caused by abnormal neural activity occurring in the absence of disease", "Pain caused from stretching of visceral tissues resulting in poorly localized cramping pain", "Pain resulting from local tissue damage that is well localized but with variable descriptions", "“Pain caused by abnormal neural activity occurring in the…”, “Pain caused from stretching of visceral tissues resulting…” and “Pain resulting from local tissue damage that is well loca…”"],
    a: 0, why: "Neuropathic pain is pain caused by abnormal neural activity occurring in the absence of disease. The distractors are the two nociceptive subtypes: “Pain caused from stretching of visceral tissues resu…” → visceral nociceptive pain (stretching of visceral tissue; poorly localized, cramping) “Pain resulting from local tissue damage that is well…” → somatic nociceptive pain (local tissue damage; well localized, variable descriptors) See 05 - Neuropathic Pain and Q65 for the symptom list." });

  Q2.sba({ id: "m10-nerve-injury-13", lec: L, ref: "#structure", src: ["workbook-msk-Q16"],
    q: "Wallerian degeneration is the process of _____ nerve tract degeneration _____ to the site of injury.",
    options: ["Retrograde, proximal", "Retrograde, distal", "Anterograde, proximal", "Anterograde, distal"],
    a: 3, why: "Wallerian degeneration is the breakdown of nerve tissue that occurs when a nerve is transected through traumatic injury. Degeneration starts at the site of injury and progresses distally (anterograde), obliterating the nerve segment distal to the injury. See Q66 for where this fits among neuropraxia/axonotmesis/neurotmesis." });

  Q2.sba({ id: "m10-nerve-injury-14", lec: L, ref: "#structure", src: ["workbook-msk-Q17"],
    q: "Nerves repair at a rate of:",
    options: ["1 mm/day", "1 cm/day", "10 cm/month", "10 inches/month"],
    a: 0, why: "1 mm/day ≈ 1 inch/month. Both halves of that equivalence are worth carrying, since exam options are written in either unit." });

  Q2.sba({ id: "m10-nerve-injury-15", lec: L, ref: "#structure", src: ["workbook-msk-Q24"],
    q: "Localize the following physical exam findings: The patient is stepping with their affected foot in a plantar flexed position during swing phase of normal gait and makes contact with their forefoot. The patient has MRC grade 3 strength in dorsiflexion and 4+ in plantar flexion.",
    options: ["Femoral nerve", "Common peroneal nerve", "Tibial nerve", "Lateral cutaneous nerve of the thigh"],
    a: 1, why: "The patient has a foot drop on gait analysis with profound weakness of the dorsiflexors (grade 3) and relatively preserved plantar flexion (4+). This lesion localizes to the common fibular/peroneal nerve — or the deep fibular/peroneal nerve for the anterior compartment specifically. See common peroneal neuropathy ." });

  Q2.sba({ id: "m10-nerve-injury-16", lec: L, ref: "#structure", src: ["workbook-msk-Q66"],
    q: "Which of the following correctly describes neuropraxia?",
    options: ["Damage to a neuron's outer sheath progressing to Wallerian degeneration, often resulting from severe crush injuries", "Complete severance of both the nerve and its sheath", "Temporary loss of sensory and motor function from transient neural ischemia & edema. Patients usually make a full recovery"],
    a: 2, why: "The three-tier classification, with all three options accounted for: Neuropraxia — temporary loss of sensory and motor function from transient neural ischemia and edema; usually full recovery. Axonotmesis — damage to the outer sheath, progressing to Wallerian degeneration; severe crush injuries. Neurotmesis — complete severance of both nerve and sheath. See Q16 for Wallerian degeneration and Q17 for the recovery rate." });

})();

/* 10.3 Clinical Approach to the Foot & Ankle · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-foot-and-ankle";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q216, new-msk-Q217, new-msk-Q218
  Q2.sba({ id: "m10-foot-and-ankle-01", lec: L, ref: "#osteology", src: ["hippo-msk-Q44"],
    q: "Milica is a 30 year old woman in your family medicine clinic seeking help for pain on the dorsum of her right foot which radiates to the space between her first and second toes. She recently took on a job at a ski resort where she teaches ski lessons for six hours a day. Which nerve has Milica most likely compressed?",
    options: ["Tibial nerve", "Common peroneal nerve", "Superficial peroneal nerve", "Deep peroneal nerve"],
    a: 3, why: "Tight boots such as ski boots can compress the deep fibular nerve where it passes under the extensor retinaculum." });

  Q2.sba({ id: "m10-foot-and-ankle-02", lec: L, ref: "#osteology", src: ["hippo-msk-Q47"],
    q: "Blanche, a 55 year old woman, comes to your walk-in clinic seeking help for pain on the bottom of her foot. The pain localizes to her heel and she tells you the pain is the worst when she gets out of bed in the morning and when she goes for a run. Based on your suspected diagnosis, which of the following would you not recommend for Blanche?",
    options: ["Night splints", "Shoes with arch support", "Physiotherapy", "Corticosteroid injections", "Cushioned heel pad"],
    a: 3, why: "Blanche most likely has plantar fasciitis. While “Night splints”, “Shoes with arch support”, “Physiotherapy”, and “Cushioned heel pad” are important non-pharmacological interventions, corticosteroid injections do not play a role." });

  Q2.sba({ id: "m10-foot-and-ankle-03", lec: L, ref: "#osteology", src: ["hippo-msk-Q48"],
    q: "Pes planus commonly occurs after an injury to which of the following muscles?",
    options: ["Tibialis posterior", "Quadratus plantae", "Peroneus longus", "Tibialis anterior"],
    a: 0, why: "While peroneus longus and tibialis anterior also play a role in supporting the medial longitudinal arch, the main contributor is tibialis posterior, and thus injury to tibialis posterior is a common cause of pes planus." });

  Q2.sba({ id: "m10-foot-and-ankle-04", lec: L, ref: "#osteology", src: ["module-msk-Q116"],
    q: "A 53 year old woman comes to see you complaining of heel pain that’s worse first thing in the morning and with activity. You suspect plantar fasciitis. Which of the following treatments would NOT be recommended?",
    options: ["Achilles stretching", "2 weeks full time use of air cast boot", "Night splints", "NSAIDs", "Weight loss if appropriate for patient"],
    a: 1, why: "From the module: An air cast boot is not recommended for plantar fasciitis, and would be excessive \"rest\" for this problem, which is more likely to improve with active therapy." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m10-foot-and-ankle-05", lec: L, ref: "#osteology", src: ["module-msk-Q118"],
    q: "A 22 year old student comes to your office complaining of lateral ankle pain. It started after she had an awkward landing while playing basketball this morning. She’s able to walk in your office, though it’s quite painful. The ankle appears swollen and there’s some bruising developing. She has tenderness on palpation around the region of the ATFL in particular, but there are no other areas of focal tenderness. Does your patient require an X-ray at this time?",
    options: ["Yes", "No"],
    a: 1, why: "Ottawa ankle rules: X-ray only for pain near the malleoli PLUS either bony tenderness at the posterior edge or tip of a malleolus or inability to bear weight for 4 steps both at injury and when assessed. She can walk and her tenderness is over the anterior talofibular ligament, not bone, so no X-ray is needed." });

  // flag: The source keyed C; the bank now scores A.
  // 01.1 - Anatomy of the Ankle and Foot (Week 10): the deep plantar artery, a branch of the dorsalis pedis, dives between the 1st and 2nd metatarsals to complete the deep plantar arch, while the medial plantar artery runs along the medial sole. The vessel at that site is the dorsalis pedis, not the medial plantar artery. Reader report #435.
  Q2.sba({ id: "m10-foot-and-ankle-06", lec: L, ref: "#osteology", src: ["module-msk-Q119"],
    q: "37 year old man was putting together a backyard playset for his children. He accidentally stepped on a board with a long nail sticking up from it. The nail penetrated his foot between the bases of the first and second metatarsals. Which of the following arteries is most likely injured at this location?",
    options: ["Dorsalis Pedis", "Lateral Plantar", "Medial Plantar"],
    a: 0, why: "01.1 - Anatomy of the Ankle and Foot (Week 10): the dorsalis pedis gives the deep plantar artery, which dives between the 1st and 2nd metatarsals to the sole and completes the deep plantar arch with the lateral plantar artery. A nail driven between the bases of the first two metatarsals therefore meets the dorsalis pedis at the point where it passes into the sole. The lecture adds that a puncture wound of the arch bleeds from both ends of the cut artery and is hard to ligate. The lateral plantar artery runs along the lateral sole before arching medially; it forms the arch but is not the vessel that passes between the first two metatarsals. The medial plantar artery runs along the medial side of the sole and supplies the medial sole and great toe." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m10-foot-and-ankle-07", lec: L, ref: "#osteology", src: ["module-msk-Q120"],
    q: "A rock climber falls from a hold, before his ropes catch his fall he lands on his feet on a projecting rock face. Radiographs reveal a fracture of the sustentaculum tali. The tendon passing immediately beneath it that would be adversely affected is the:",
    options: ["Peroneus Longus", "Flexor Digitorum Longus", "Flexor Hallucis Longus", "Tibialis Anterior", "Tibialis Posterior"],
    a: 2, why: "The tendon of flexor hallucis longus runs in the groove directly beneath the sustentaculum tali, so a fracture there threatens it. Flexor digitorum longus and tibialis posterior pass higher, around the medial malleolus, and the anterior and lateral compartment tendons are nowhere near it." });

  // note: LETTER REF
  Q2.sba({ id: "m10-foot-and-ankle-08", lec: L, ref: "#osteology", src: ["new-msk-Q154"],
    q: "A 24 year-old university student landed on someone else's foot playing volleyball and fell. She was carried off the court. Severe lateral ankle and lateral leg pain with any movement of the foot or ankle, and significant swelling around the ankle.\nWhen does she need an ankle X-ray series?",
    options: ["Always, since the swelling is significant", "Only if the pain is still present after a week", "If there is malleolar pain and either bone tenderness at the posterior edge or tip of a malleolus, or she cannot bear weight for four steps", "Only if the base of the 5th metatarsal is tender"],
    a: 2, why: "Slide 37, \"The Ottawa Ankle Rules\": \"An ankle X-Ray series is only required if there is any pain in the malleolar zone and... bone tenderness at the posterior edge or tip of the lateral malleolus OR of the medial malleolus OR an inability to bear weight both immediately and in the emergency department for four steps.\" The base of the 5th metatarsal (“Only if the base of the 5th metatarsal is tender”: belongs to the foot series of the Ottawa Foot and Ankle Rules. Swelling (“Always, since the swelling is significant”: is not one of the rules." });

  Q2.sba({ id: "m10-foot-and-ankle-09", lec: L, ref: "#osteology", src: ["new-msk-Q155"],
    q: "The same 24 year-old volleyball player. Her Ottawa ankle rules are negative: a lateral ankle sprain.\nWhat are you thinking for management?",
    options: ["Cast immobilization for 6 weeks", "Protected weight bearing as needed, RICE, analgesia, and physio progressing to proprioception", "Early surgical repair of the lateral ligaments", "Strict non-weight bearing and an MRI"],
    a: 1, why: "Slide 40, \"Management\": Education: \"This will get better! But might be a nuisance long term\" · Non-pharm: protected weight bearing PRN, RICE, physio ROM → strength → proprioception → sport specific · Pharm: acetaminophen, NSAIDs · Surgical/intervention: \"Almost never\". Lateral, because an ankle sprain is usually an inversion injury tearing the ATFL first." });

  // flag: Built from the Schulich Reviews high-yield slide on plantar fasciitis; checked against the upper-year note 01.2 - Clinical Approach to the Ankle and Foot.
  Q2.sba({ id: "m10-foot-and-ankle-10", lec: L, ref: "#osteology", src: ["reviews-msk-Q28"],
    q: "A 50-year-old woman has heel pain that is worst with her first steps in the morning and after sitting. She is tender at the medial calcaneal tuberosity and passive dorsiflexion of the toes reproduces the pain. What is the most likely diagnosis?",
    options: ["Achilles tendinopathy", "Morton neuroma", "Plantar fasciitis", "Tibialis posterior dysfunction", "Achilles tendon rupture"],
    a: 2, why: "Plantar fasciitis is a clinical diagnosis: plantar heel pain worse when initiating walking (first steps in the morning) plus point tenderness at the origin of the plantar fascia on the medial calcaneal tuberosity, often with a tight Achilles. Achilles tendinopathy hurts at the posterior heel near its insertion." });

  // flag: Built from the Schulich Reviews high-yield slide on lateral ankle sprain; checked against the upper-year note 01.2 - Clinical Approach to the Ankle and Foot.
  Q2.sba({ id: "m10-foot-and-ankle-11", lec: L, ref: "#osteology", src: ["reviews-msk-Q29"],
    q: "A 23-year-old basketball player lands on another player's foot, rolling the ankle into inversion with the foot plantarflexed. Which ligament is most likely injured?",
    options: ["Calcaneofibular ligament", "Posterior talofibular ligament", "Deltoid ligament", "Anterior talofibular ligament", "Anterior tibiofibular ligament"],
    a: 3, why: "Most ankle sprains are lateral: inversion with plantarflexion (the least stable position) injures the ATFL most often, then the CFL, then the PTFL. The anterior drawer test assesses the ATFL. Medial sprains involve the deltoid ligament." });

  Q2.sba({ id: "m10-foot-and-ankle-12", lec: L, ref: "#osteology", src: ["workbook-msk-Q39"],
    q: "What is the most commonly injured ligament of the ankle?",
    options: ["Calcaneofibular ligament", "Deltoid ligament", "Posterior talofibular ligament", "Anterior talofibular ligament"],
    a: 3, why: "The anterior talofibular ligament — injured during hyper-inversion of the ankle, which is the common mechanism. See ankle sprain ." });

  Q2.sba({ id: "m10-foot-and-ankle-13", lec: L, ref: "#osteology", src: ["workbook-msk-Q46"],
    q: "Which of these patients requires further assessment and an x-ray?",
    options: ["An 18-year-old female trips over a soccer ball while playing pick-up in a park. She is unable to weight bear on her left leg following the injury and is partially carried and driven to UH to see you. In the emergency department she still cannot weight bear to let you see her gait.", "A 26-year-old male comes in limping from a construction site. He can slightly weight bear during his limping. On examination you note tenderness in the last 4 cm of lateral malleolus.", "A 45-year-female comes in after tripping while getting out of the shower. On examination she has marked tenderness over the base of the 5th metatarsal.", "All of the patients above need an ankle or foot X-ray series"],
    a: 3, why: "Apply the Ottawa Foot and Ankle Rules : Ankle series if unable to weight bear immediately post-trauma AND in the emergency room → patient Ankle series if pain over the bottom 6 cm of the medial OR lateral malleolus → patient “A 26-year-old male comes in limping from a construct…” (4 cm falls inside 6 cm) Foot series if pain over the base of the 5th metatarsal or the navicular bone → patient C" });

  Q2.sba({ id: "m10-foot-and-ankle-14", lec: L, ref: "#osteology", src: ["workbook-msk-Q47"],
    q: "A patient comes to you after rolling her ankle. You note that she is not able to weight bear and so you send her for an x-ray. Which of the following are incorrect management?",
    options: ["You should image the ankle properly with an AP, lateral and mortise view", "You find that the patient has an ankle with an approximate displacement of her medial malleolus by 1 mm, with the mortise undisplaced. You decide to manage her with conservative treatment", "You find that the patient has an ankle with bi-malleolar fracture, but the mortise is not displaced, and the medial malleolus displaced under 2 mm. This patient should be considered for surgical management.", "Ankle fractures classified as B and C are regarded as 'unstable'", "All of the above are true"],
    a: 4, why: "All of the above are true. “You should image the ankle properly with an AP, late…” — AP, lateral and mortise are the normal ankle series. “You find that the patient has an ankle with an appro…” — the findings meet the criteria for non-operative treatment: (i) single malleolus involvement, (ii) mortise undisplaced, (iii) <2 mm of malleolar displacement. “You find that the patient has an ankle with bi-malle…” — correctly escalates, because it involves a bimalleolar fracture (failing criterion i). “Ankle fractures classified as B and C are regarded a…” — Weber categories: A = fracture below the syndesmosis, B = fracture at the syndesmosis, C = fracture above the malleolus. With fractures below the syndesmosis and only 1 malleolus involved, the ankle is relatively stable and can likely be managed conservatively — so “You find that the patient has an ankle with an appro…” and “You find that the patient has an ankle with bi-malle…” are the unstable ones." });

  // note: LETTER REF
  Q2.sba({ id: "m10-foot-and-ankle-15", lec: L, ref: "#osteology", src: ["workbook-msk-Q48"],
    q: "A patient comes to you following a long run in the woods. They complain of having stepped into a pot hole and having their right foot forcefully pushed up toward their shin (dorsiflexed) and hearing a 'pop'. Following she had a great deal of pain. On examination you note a swollen painful ankle with a concentration of swelling on the back of the ankle and heel. On examination you find she has 5- strength in dorsiflexion, eversion and inversion, and a 1 in plantar flexion. What statement is correct?",
    options: ["The patient appears to have sustained a L4-5 injury, and is likely to display what is called a 'drop foot'.", "The patient likely has a likely ankle sprain. The side whether talofibular ligaments or deltoid ligaments have not yet been determined by this examination.", "Patient seems to be suffering from a common runner's injury called 'plantar fasciitis'", "This patient would be expected to have a positive Thompson test, and may have a history of gout and seronegative arthropathies."],
    a: 3, why: "This is an Achilles tendon rupture — suspected from the isolated loss of plantar flexor strength (grade 1), the characteristic swelling at the back of the heel, and the history of forceful dorsiflexion. A positive Thompson test confirms it. There is also an association with chronic tendonitis seen in patients with gout and seronegative arthropathies, though that history is not required. “The patient likely has a likely ankle sprain. The si…” is possible with this mechanism, but the specific loss of plantar flexor tone, the location of swelling, and no pain over the medial or lateral ankle argue against a simple ankle sprain . “Patient seems to be suffering from a common runner's…” — plantar fasciitis was possibly present in a runner, but would not produce this swelling or loss of plantar flexor strength. See Achilles tendinopathy ." });

})();

/* DSSG Nerve & Soft Tissue Injury: Review Sheet · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-dssg-nerve-soft-tissue";
  Q2.sba({ id: "m10-dssg-nerve-soft-tissue-01", lec: L, ref: "#case1",
    q: "A student wakes after sleeping on a flexed elbow with tingling in his little finger and the ulnar half of his ring finger. Sensation over the medial forearm is normal. Tinel's sign is positive behind the medial epicondyle. Where is the lesion, and what grade is most likely?",
    options: ["Ulnar nerve at the cubital tunnel; neurapraxia, expected to recover in days to weeks", "Ulnar nerve at Guyon's canal; axonotmesis", "C8 root; neurapraxia", "Medial cord of the brachial plexus; neurotmesis", "Ulnar nerve at the cubital tunnel; neurotmesis needing repair"],
    a: 0, why: "Tingling in the ulnar digits with a Tinel's at the elbow puts the lesion at the cubital tunnel. The spared medial forearm confirms the level is below the branch point of the medial antebrachial cutaneous nerve, which leaves the medial cord, so the plexus and root are out. A compression from sleeping on the elbow is a conduction block — neurapraxia, the Saturday-night-palsy grade — and recovers in days to weeks." });

  Q2.sba({ id: "m10-dssg-nerve-soft-tissue-02", lec: L, ref: "#case1",
    q: "Marie, 48, has neck pain radiating down the right arm. Her biceps and brachioradialis reflexes are absent on the right, elbow flexion and wrist extension are weak, and turning her head to the right with axial compression reproduces the arm pain. Which diagnosis fits?",
    options: ["Right C6 radiculopathy", "Right C7 radiculopathy", "Carpal tunnel syndrome", "Rotator cuff impingement", "Cervical facet-mediated pain"],
    a: 0, why: "Biceps and brachioradialis are the C6 reflexes, elbow flexion and wrist extension the C6 myotome, and a positive Spurling's manoeuvre marks root compression: a right C6 radiculopathy. C7 would take the triceps reflex and extension strength; carpal tunnel spares reflexes; facet pain radiates no further than the shoulder with a normal neurological exam." });

  Q2.sba({ id: "m10-dssg-nerve-soft-tissue-03", lec: L, ref: "#case1",
    q: "Harold, 60, has shoulder pain with a painful arc on raising the arm. Active abduction is limited by pain, but the examiner can passively move the shoulder through full range. His neighbour George, 58, has global loss of BOTH active and passive range, worst in external rotation. What are the two diagnoses?",
    options: ["Harold rotator cuff impingement; George adhesive capsulitis", "Harold adhesive capsulitis; George rotator cuff impingement", "Both rotator cuff tears", "Both adhesive capsulitis", "Harold biceps tendinopathy; George acromioclavicular arthritis"],
    a: 0, why: "The discriminator is active versus passive range. A cuff problem hurts when the patient uses the cuff — active movement, painful arc — but passive range is preserved. Adhesive capsulitis stiffens the capsule itself, so active AND passive range are lost together, classically worst in external rotation. George's pattern cannot be a cuff problem." });

  Q2.sba({ id: "m10-dssg-nerve-soft-tissue-04", lec: L, ref: "#case1",
    q: "Kevin, 34, felt sudden low back pain lifting a box with flexion and rotation two weeks ago. Pain is worse on extension; he has no leg symptoms, normal strength and reflexes, no fever, weight loss or bladder trouble. What management is right?",
    options: ["No imaging: treat as acute mechanical low back pain and keep him active", "MRI of the lumbar spine now", "X-ray now, MRI if that is normal", "Bed rest until pain-free", "Urgent surgical referral"],
    a: 0, why: "He has acute mechanical low back pain — the lifting mechanism and extension-worsened pain point to the facet joints — with no red flags and a duration under six weeks, so imaging is not indicated: it would change nothing and often turns up incidental findings. Management is staying active, analgesia and reassurance; imaging waits for red flags, neurological signs or failure to settle." });

  Q2.sba({ id: "m10-dssg-nerve-soft-tissue-05", lec: L, ref: "#case1",
    q: "Three weeks after his cubital-tunnel episode, the student has an electrodiagnostic study. Needle EMG of the ulnar-innervated muscles shows no denervation, though conduction across the elbow is blocked. What does this finding mean for prognosis?",
    options: ["The axons are intact — neurapraxia — so full recovery over days to weeks is expected", "The nerve is transected and needs urgent repair", "Axonotmesis: recovery will take months at an inch a month", "A conversion disorder explains the weakness", "The study must be wrong, since he has symptoms"],
    a: 0, why: "Denervation on needle EMG appears when axons have died. Its absence, despite a conduction block across the elbow, means the axons are alive and only the myelin at the compression site has failed — neurapraxia, Seddon's mildest grade. Remyelination restores conduction over days to weeks, so reassurance and avoiding further pressure are the whole treatment." });
})();

/* 10.4 Fracture Radiology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-fracture-radiology";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q129, new-msk-Q139, new-msk-Q266
  Q2.sba({ id: "m10-fracture-radiology-01", lec: L, ref: "#approach", src: ["workbook-msk-Q19"],
    q: "A comminuted fracture is a:",
    options: ["Fracture involving the long bone", "Fracture involving the flare of a long bone", "Fracture involving the joint surface", "Fracture involving more than two fragments"],
    a: 3, why: "Comminuted = more than two fragments. The distractors are the other descriptors: “Fracture involving the long bone” → diaphyseal fracture “Fracture involving the flare of a long bone” → metaphyseal fracture (\"the flare\") “Fracture involving the joint surface” → intra-articular fracture" });

  // flag: The key restates the option and stops.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 04 - Fracture Radiology and 05 - Fracture Management , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "m10-fracture-radiology-02", lec: L, ref: "#approach", src: ["workbook-msk-Q20"],
    q: "Complete the following statement: A _____ fracture does not involve external environmental contamination and has _____ outcomes whereas a _____ fracture involves contamination of soft tissues and has _____ outcomes.",
    options: ["Closed, poorer, open, better", "Closed, better, open, poorer", "Open, poorer, closed, better", "Open, better, closed, poorer"],
    a: 1, why: "Closed → better; open → poorer. From Fracture Management and Fracture Radiology. An open (compound) fracture exposes the bone or fracture hematoma to the external environment through a break in the skin, so it is contaminated by definition. The lecture lists its cost: ↑ infection, non-union, delayed union and incomplete recovery, worst after high-energy trauma. That is why management aims to convert an unstable, contaminated wound into a stable, clean one - early antibiotics and tetanus, debridement and irrigation, early closure. A closed fracture keeps the soft-tissue envelope intact and does better. “Closed, poorer, open, better” gets the outcomes backwards. “Open, poorer, closed, better”, “Open, better, closed, poorer” swap the definitions: it is the open fracture that is contaminated. Any wound near a fracture, even a distant one, counts as open until proven otherwise." });

  Q2.sba({ id: "m10-fracture-radiology-03", lec: L, ref: "#approach", src: ["workbook-msk-Q21"],
    q: "A greenstick fracture is a:",
    options: ["Fracture involving the epiphysis and intra-articular surface", "Pediatric fracture involving the growth plates and results in poorer bone development", "Fracture involving a leafy plant", "Pediatric fracture that occurs because young bone is softer and less brittle"],
    a: 3, why: "A greenstick fracture is a pediatric fracture occurring because young bone is softer and less brittle — it bends and cracks on one side rather than snapping through. See Q82, where the radiographic appearance is the question." });

  // note: LETTER REF
  Q2.sba({ id: "m10-fracture-radiology-04", lec: L, ref: "#approach", src: ["workbook-msk-Q22"],
    q: "A unique complication of fractures involving growth plates is:",
    options: ["Infection", "Non-union", "Growth arrest", "Excess ossification"],
    a: 2, why: "Growth arrest. Note the word unique in the stem: infection and non-union (“Infection”, “Non-union”: are common complications of any fracture, so neither is unique to physeal injury. Excess ossification (“Excess ossification”: is not a fracture complication. See Salter-Harris fractures ." });

  Q2.sba({ id: "m10-fracture-radiology-05", lec: L, ref: "#approach", src: ["workbook-msk-Q32"],
    q: "Which of the following is a typical reason why casting may fail to maintain reduction?",
    options: ["Excess padding inside cast", "Insufficient padding inside cast", "padding doesn't affect success of reduction"],
    a: 0, why: "Excess padding interferes with proper reduction — the limb can move inside the cast, so the cast no longer holds the alignment." });

  Q2.sba({ id: "m10-fracture-radiology-06", lec: L, ref: "#approach", src: ["workbook-msk-Q50"],
    q: "You are counselling Mr. M about potential complications following surgical treatment of his fractured tibia. Which of the following are potential complications that you should discuss with him?",
    options: ["Non-union: failure of a fracture to heal after adequate realignment often due to poor blood supply", "Avascular necrosis: degeneration of a piece of bone due to inadequate blood supply", "Arthritis: can result from malunion or joint space narrowing resulting in degeneration of articular surfaces.", "Both “Avascular necrosis: degeneration of a piece of bone due t…” and “Arthritis: can result from malunion or joint space narrow…”", "All of the above"],
    a: 4, why: "Non-union, avascular necrosis and arthritis are all possible complications after fracture of a bone — and each definition as given in the options is correct." });

  // flag: The key gives the letter only. The two ordering rules that eliminate every distractor: hematoma comes first (bleeding precedes the inflammatory response) and remodelling comes last.
  Q2.sba({ id: "m10-fracture-radiology-07", lec: L, ref: "#approach", src: ["workbook-msk-Q67"],
    q: "What are the six stages of fracture healing in their appropriate order?",
    options: ["Inflammatory stage, hard callus stage, remodelling stage, hematoma stage, granulation stage, soft callus stage", "Hematoma stage, inflammatory stage, granulation stage, soft callus stage, hard callus stage, remodelling stage", "Inflammatory stage, hematoma stage, soft callus stage, hard callus stage, granulation stage, remodelling stage", "Hematoma stage, inflammatory stage, granulation stage, remodelling stage, soft callus stage, hard callus stage", "Remodeling stage, soft callus stage, hard callus stage, inflammatory stage, hematoma stage, granulation stage"],
    a: 1, why: "Hematoma → inflammatory → granulation → soft callus → hard callus → remodelling." });

  Q2.sba({ id: "m10-fracture-radiology-08", lec: L, ref: "#approach", src: ["workbook-msk-Q78"],
    q: "A 25-year-old man presents to the emergency department after falling off his skateboard onto his outstretched right hand. He reports immediate pain and swelling in the wrist and is unable to move his hand. On physical exam, there is tenderness to palpation over the anatomical snuffbox and decreased sensation over the radial aspect of the hand. Which of the following is the most likely diagnosis?",
    options: ["Scaphoid fracture", "Colles fracture", "Radial head fracture", "Distal radius fracture"],
    a: 0, why: "FOOSH injuries are a common cause of wrist fractures, with the scaphoid the most commonly fractured bone in the wrist. The anatomical snuffbox is on the radial side of the wrist and contains the scaphoid; snuffbox tenderness is the classic finding, and patients may also have decreased sensation over the radial aspect of the hand from injury to the superficial radial nerve. The distractors, each with its own signature: Colles fracture — distal radius with dorsal displacement, typically older patients with osteoporosis (see Q84) Radial head fracture — at the elbow; adults who FOOSH with an extended elbow Distal radius fracture — common, but does not involve the anatomical snuffbox See scaphoid fracture ." });

  Q2.sba({ id: "m10-fracture-radiology-09", lec: L, ref: "#approach", src: ["workbook-msk-Q79"],
    q: "A 35-year-old woman presents to the emergency department after a fall on her outstretched hand. She reports immediate pain and swelling in the wrist and is unable to move her hand. X-rays are negative for fracture, but there is tenderness to palpation over the anatomic snuffbox and the patient is unable to grip objects. Which of the following is the most appropriate next step in management?",
    options: ["Place the wrist in a cast for 6 weeks", "Repeat the x-ray in 1 week", "Perform a CT scan of the wrist", "Order an MRI of the wrist"],
    a: 3, why: "A negative x-ray does not rule out a scaphoid fracture — scaphoid fractures may not be visible on initial films. With high clinical suspicion, order an MRI, which is the imaging modality of choice for diagnosing them. Why the rest fail: “Place the wrist in a cast for 6 weeks” — casting for 6 weeks without proper diagnosis may lead to further complications. “Repeat the x-ray in 1 week” — a repeat x-ray in 1 week may still not show the fracture. “Perform a CT scan of the wrist” — CT shows better detail than plain film, but MRI is the modality of choice. Why this matters: a scaphoid fracture is a serious injury and can lead to avascular necrosis of the bone if left untreated — the same blood-supply logic as Q13." });

  Q2.sba({ id: "m10-fracture-radiology-10", lec: L, ref: "#approach", src: ["workbook-msk-Q82"],
    q: "A 7-year-old boy presents to the emergency department after falling off his bike and injuring his forearm. X-rays reveal an incomplete fracture of the radius with evidence of cortical thickening on the convex side of the bone, and no significant displacement or angulation. Which of the following types of fractures is the most likely diagnosis?",
    options: ["Colles fracture", "Monteggia fracture", "Buckle fracture", "Torus fracture", "Greenstick fracture"],
    a: 4, why: "Incomplete fracture with cortical thickening on the convex side is characteristic of a greenstick fracture . These are common in children because of the pliability of their bones, and typically occur in long bones when a bending force is applied. The distractors: Colles fracture — distal radius fracture in older adults who FOOSH Monteggia fracture — fracture of the proximal ulna with dislocation of the radial head Buckle fracture — an incomplete fracture with bulging of the cortex on one side due to compression Torus fracture — another term for a buckle fracture, which is why “Buckle fracture” and “Torus fracture” cannot both be the single best answer" });

  Q2.sba({ id: "m10-fracture-radiology-11", lec: L, ref: "#approach", src: ["workbook-msk-Q83"],
    q: "A 28-year-old male presents to the emergency department with a history of falling onto his outstretched arm during a football game. He complains of severe pain in his left shoulder and inability to move it. On examination, his left arm is held in adduction and internal rotation. X-ray reveals a dislocated humeral head posterior to the glenoid. What is the most common cause of posterior shoulder dislocations?",
    options: ["Seizures", "Electric shock", "Trauma", "Rotator cuff tear"],
    a: 2, why: "Trauma is the most common cause of posterior shoulder dislocations, accounting for approximately 75-90% of cases. Seizures and electric shock can also cause posterior dislocations — they are the classically taught associations — but they are much less common, which is the trap this question sets. A rotator cuff tear is not a cause of posterior dislocation." });

  // flag: The key stops at Q83; there is no entry for Q84. The answer above is reasoned, but it is well supported by the workbook's own text elsewhere: Q78's explanation defines a Colles fracture as "a fracture of the distal radius with dorsal displacement of the wrist... typically seen in older patients with osteoporosis" — exactly this stem.
  // The distractors: Smith fracture is the reverse (distal radius with volar/palmar displacement); Monteggia is proximal ulna + radial head dislocation (per Q82); Barton is an intra-articular distal radius fracture with carpal subluxation.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 04 - Fracture Radiology and 05 - Fracture Management , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "m10-fracture-radiology-12", lec: L, ref: "#approach", src: ["workbook-msk-Q84"],
    q: "A 55-year-old female presents to the emergency department after falling on her outstretched hand. She complains of wrist pain and deformity. On examination, her wrist is swollen and tender, and there is an obvious dorsal angulation of the distal radius. X-ray reveals a fracture of the distal radius with dorsal displacement. What is the name of this fracture?",
    options: ["Smith fracture", "Monteggia fracture", "Barton fracture", "Colles fracture"],
    a: 3, why: "Colles fracture . From Colles fracture and Smith's fracture. Two discriminators settle every distal-forearm eponym: the mechanism and the direction of the distal fragment. A Colles fracture is the FOOSH (fall onto outstretched hand) injury with dorsal angulation of the distal radius - exactly this stem, in the older patient the workbook's own Q78 describes. “Smith fracture” fails: Smith's fracture is the reverse - volar displacement, from a fall on a flexed wrist or a blow to the dorsum. “Monteggia fracture” fails: Monteggia is a proximal ulna fracture with radial head dislocation - the elbow, not the wrist (Q82). “Barton fracture” fails: Barton is an intra-articular rim fracture of the distal radius with carpal subluxation; nothing here says intra-articular." });

})();

/* 10.5 Fracture Management · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-fracture-management";
  // SKIPPED (pairing/unkeyed/free): module-msk-Q189, new-msk-Q126, new-msk-Q130, new-msk-Q131, new-msk-Q134, new-msk-Q135, new-msk-Q136, new-msk-Q140, new-msk-Q152, new-msk-Q214, new-msk-Q215, new-msk-Q224, new-msk-Q268, new-msk-Q269, new-msk-Q272, new-msk-Q274
  Q2.sba({ id: "m10-fracture-management-01", lec: L, ref: "#goals", src: ["hippo-msk-Q24"],
    q: "A 76 year old female patient with osteoporosis presents to the ER in immense pain over her right hip around the region of the greater trochanter for the past 6hrs. She reports rolling off her couch when she was napping and landing on her hip. You order an xray and confirm a intrascapular femoral neck fracture. What is the next step in the management of this patient?",
    options: ["Recommend conservative management for this patient – non-weight bearing for 3-4 weeks", "Surgical arthroplasty within 2-4 weeks", "Urgent open reduction and internal fixation (ORIF) within 48hrs", "Urgent hemiarthroplasty or total hip arthroplasty within 48hrs"],
    a: 3, why: "With hip fractures, surgery outcomes are best when surgery is performed within 24-48hrs of the fracture. For older patients (60+), the surgical method of choice is a hemiarthroplasty or total hip arthroplasty over ORIF." });

  // note: LETTER REF
  Q2.sba({ id: "m10-fracture-management-02", lec: L, ref: "#goals", src: ["hippo-msk-Q38"],
    q: "Which of the following is true for fracture healing?",
    options: ["Primary healing is healing that comes spontaneously and seen more commonly", "Bony callus forms at fracture site, then revascularization occurs", "Distal humerus takes longer to heal than proximal humerus", "Malunion refers to no healing in 6-9 months", "Healing takes longer if the fracture is extraarticular since there is no synovial fluid involved"],
    a: 2, why: "“Primary healing is healing that comes spontaneously…” is wrong because this describes secondary healing, primary healing is the contact healing after closed reduction or ORIF. “Bony callus forms at fracture site, then revasculari…” is wrong because revascularization occurs first, then formation of bony callus occurs after. “Distal humerus takes longer to heal than proximal hu…” is correct. “Malunion refers to no healing in 6-9 months” describes nonunion. “Healing takes longer if the fracture is extraarticul…” is wrong because intraarticular fractures take a longer time to heal." });

  Q2.sba({ id: "m10-fracture-management-03", lec: L, ref: "#goals", src: ["hippo-msk-Q39"],
    q: "50 year old patient presents to the emergency department following a motor vehicle accident. Xrays show that there is a talar neck fracture. The patient undergoes ORIF. What complication will the patient most likely experience following this injury?",
    options: ["Posttraumatic arthritis", "Osteonecrosis", "Osteoarthritis", "Heterotopic ossification"],
    a: 0, why: "Posttraumatic arthritis is the most likely complication following ankle fracture. Osteonecrosis is possible, but not as likely as posttraumatic arthritis. Osteoarthritis and heterotopic ossification are not likely in the ankle." });

  Q2.sata({ id: "m10-fracture-management-04", lec: L, ref: "#goals", src: ["hippo-msk-Q40"],
    q: "Patient presents with an open tibial fracture with a skin defect measuring 5cm. Which of the following are true? (select all that apply)",
    options: ["There is an increased chance of nonunion and infection", "Obtain tetanus status and administer tetanus prophylaxis", "Take a swab and wait for culture results before administering antibiotics", "Contact plastic surgery to perform flap surgery"],
    a: [0, 1], why: "There is an increased chance of complications (infection, nonunion, time to union) for open fractures. It is important to get tetanus status and prophylaxis for all open fractures. Do not wait for culture to administer antibiotics. Since this is a grade 2 open fracture, there is no need for flap surgery." });

  Q2.sba({ id: "m10-fracture-management-05", lec: L, ref: "#goals", src: ["module-msk-Q188"],
    q: "A patient has repeat X-rays done 7 days after sustaining a distal radius fracture for which she underwent a closed reduction and casting. The fracture actually looks slightly wider than it did initially. The patient is doing well clinically, there is no new pain at the site. The alignment of the fracture fragments is otherwise unchanged (ie. no new angulation or translation). What is the most likely explanation for this finding?",
    options: ["Nonunion", "Infection", "Early fracture healing", "Failure to maintain reduction"],
    a: 2, why: "It’s too early to identify nonunion, and infection is unlikely in this closed fracture in a clinically well person. The reduction appears to be maintained given the absence of new deformity at the site. Most likely, the fracture line appears slightly widened due to the normal bony resorption that occurs in early fracture healing." });

  Q2.sba({ id: "m10-fracture-management-06", lec: L, ref: "#goals", src: ["new-msk-Q153"],
    q: "The same 76 year-old woman, who lives alone and is independent, after her hip is fixed.\nWhich is part of the plan before she goes home?",
    options: ["Crutches and discharge home the day after surgery", "Bed rest until the fracture has healed on X-ray", "Stop her prednisone immediately", "Mobilize early, plan for living alone, and address her bone health"],
    a: 3, why: "Slide 33, \"A few parting thoughts from your friendly neighbourhood rehab specialist\": \"Get up and get moving! SO MANY complications can arise from bed rest/immobility... Your patient is a person! She lives alone and is independent... do you just give her some crutches and send her on her way? Let's try to avoid ending up back here... Consider her bone health!\" Her prednisone and rheumatoid arthritis make osteoporosis the thing to treat." });

  Q2.sba({ id: "m10-fracture-management-07", lec: L, ref: "#goals", src: ["new-msk-Q62"],
    q: "Let's Review a Case! Open fracture. Distal 1/3 tibial diaphysis. Spiral. Mild displacement: shortened, posterior translation, apex lateral angulation.\nWhat to do??",
    options: ["IV cefazolin, tetanus prophylaxis, early debridement, irrigation and an intramedullary nail", "Closed reduction and a cast, then antibiotics and tetanus only if a wound infection develops", "Splint and elevate, then delayed surgery and wound closure once the swelling has settled", "Irrigate the wound in the emergency room, close it, and treat the fracture as a closed one"],
    a: 0, why: "The lecture works the case: early antibiotics (2 g IV cefazolin); tetanus prophylaxis, given in the emergency room; early surgery, removing all devitalized tissue including bone fragments, gently irrigating with sterile saline, and stabilizing with an intramedullary nail; and early closure of the soft tissue envelope where possible (minimal contamination plus minimal debridement = direct closure during the open reduction and internal fixation). The goal is to convert an unstable contaminated wound into a stable clean environment. “Closed reduction and a cast, then antibiotics and te…” waits for infection instead of giving early antibiotics, and a cast is not the definitive stabilization here. “Splint and elevate, then delayed surgery and wound c…” delays the surgery and the closure that the lecture wants early. “Irrigate the wound in the emergency room, close it,…” treats an open fracture as closed, when any fracture with a wound is open until proven otherwise and needs operative debridement." });

  // note: LETTER REF
  Q2.sba({ id: "m10-fracture-management-08", lec: L, ref: "#goals", src: ["new-msk-Q63"],
    q: "Sooo...tibial fracture with increasing narcotic requirements, terrible pain, pain increases with dorsiflexion or plantar flexion. Which of the following is the most likely diagnosis?",
    options: ["Deep vein thrombosis", "Heterotopic ossification", "Avascular necrosis of the tibia", "Compartment syndrome"],
    a: 3, why: "This is the lecture's compartment syndrome picture: a clinical diagnosis of pain out of proportion to the injury and pain with passive stretch of the muscle involved in the compartment, then paresthesia (midterm), paralysis (very late) and pulselessness (not typical). The lower leg is the most common site, and a tibial fracture bleeds and swells inside fixed fascial borders. It is an urgent call to orthopedics: remove casts and dressings, elevate, cool, monitor, and definitive fasciotomy. Deep vein thrombosis (“Deep vein thrombosis”: is a thromboembolic complication from Virchow's triad, not pain on moving the foot. Heterotopic ossification (“Heterotopic ossification”: is ectopic bone around a joint, presenting as stiffness. Avascular necrosis (“Avascular necrosis of the tibia”: occurs in bones with a retrograde blood supply: femoral head, talus, scaphoid, not the tibia." });

})();

/* 10.6 MSK Oncology: Soft Tissue Tumours · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-msk-oncology";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q209, new-msk-Q210, new-msk-Q211, new-msk-Q212, new-msk-Q213
  Q2.sba({ id: "m10-msk-oncology-01", lec: L, ref: "#soft-tissue", src: ["hippo-msk-Q35"],
    q: "Patient with a family history of neurofibromatosis presents with a mass that is less than 5cm, tethered, and deep on the hip. What is the best sampling method for this lesion?",
    options: ["FNAB", "Core biopsy", "Incisional biopsy", "Excisional biopsy"],
    a: 1, why: "Suspect sarcoma, so best sampling method is core biopsy. FNAB cannot provide cell organization and structure. Incisional is more invasive than core biopsy. Excisional biopsy is not ideal for sarcoma." });

  Q2.sata({ id: "m10-msk-oncology-02", lec: L, ref: "#soft-tissue", src: ["hippo-msk-Q36"],
    q: "Patient with a family history of neurofibromatosis presents with a mass that is less than 5cm, tethered, and deep on the hip.\nThe biopsy sample confirms sarcoma. What are the next management steps?",
    options: ["Pre op chemo", "Pre op radiation", "Surgery", "Adjuvant chemo", "Post op chest CT"],
    a: [1, 2, 4], why: "Treatment is pre op radiation, then surgery. These tumors are resistant to chemotherapy, so no chemo done. Post op chest CT important to monitor recovery." });

  // note: LETTER REF
  Q2.sba({ id: "m10-msk-oncology-03", lec: L, ref: "#soft-tissue", src: ["new-msk-Q57"],
    q: "Case 1. 33 year old ♂ with back/flank mass. History: noticed 6 years ago; \"big\"; not quite doubled in size; uncomfortable; multiple other lumps; has an uncle with lumps. Physical exam: obvious mass; skin over intact, normal; \"big\"; in subcutaneous tissues; easily mobile; other lesions, obvious lipomas.\nWhat Do You Do Next?",
    options: ["Excisional biopsy with minimal surrounding tissue", "Fine needle aspiration for cytology", "Imaging (MRI preferred) or a surgical expert", "Reassure as a lipoma, no further workup"],
    a: 2, why: "The lecture answers with its guideline: a mass > 5 cm goes to imaging (MRI preferred, CT, rarely ultrasound) or a surgical expert, then biopsy, whatever its other features. \"Big\" here is 17 × 16 × 5 cm on the ultrasound that follows: \"probable lipoma, cannot rule out sarcoma, recommend MRI... or referral to surgeon familiar with soft-tissue tumors.\" Excision (“Excisional biopsy with minimal surrounding tissue”: is only for a mass < 5 cm with no suspicious features, and an excisional biopsy is \"not ideal if sarcoma\". Fine needle aspiration (“Fine needle aspiration for cytology”: is not widely used for primary diagnosis: poor cell yield, hard to tell tumour types apart. Reassuring (“Reassure as a lipoma, no further workup”: is the \"whoops\" the lecture warns about: a lump assumed benign that turns out to be a sarcoma." });

  // note: LETTER REF
  Q2.sba({ id: "m10-msk-oncology-04", lec: L, ref: "#soft-tissue", src: ["new-msk-Q58"],
    q: "Case 1, continued. The mass is excised. On pathology there are fat cells with spindle and multinucleated cells. Immunohistochemistry is MDM2 negative and CD34 positive.\nWhich of the following is the most likely diagnosis? (follow-up assembled from the case notes, which pose no question here)",
    options: ["Well-differentiated liposarcoma", "Spindle cell/pleomorphic lipoma", "Dedifferentiated liposarcoma", "Myxoid liposarcoma"],
    a: 1, why: "The notes give the differential for fat with spindle and multinucleated cells: benign spindle cell/pleomorphic lipoma (observe) versus malignant well-differentiated liposarcoma (atypical lipomatous tumour), and resolves it with immunohistochemistry: \"MDM2 negative and CD34 positive -> lipoma\" (the result is labelled spindle cell/pleomorphic lipoma). Well-differentiated liposarcoma (“Well-differentiated liposarcoma”: is the alternative that MDM2 negativity rules out. Dedifferentiated liposarcoma (“Dedifferentiated liposarcoma”: is case 4's diagnosis, shown with MDM2 staining. Myxoid liposarcoma (“Myxoid liposarcoma”: shows lipoblasts, uniform oval cells, branching capillaries and a myxoid stroma." });

  Q2.sba({ id: "m10-msk-oncology-05", lec: L, ref: "#soft-tissue", src: ["new-msk-Q59"],
    q: "Case 2. 18 year old ♂ brought in by his mother with right hip mass. History: noticed 18 mos ago? no change?; no trauma; asymptomatic; no other lumps; no family history. Physical exam: obvious mass; skin over intact, normal; size of small plum; in subcutaneous tissues; tethered; nodes clear.\nWhat Next?",
    options: ["Reassure, and review the mass in clinic in a year", "Excise it, since it is under 5 cm and asymptomatic", "Fine needle aspiration, then excise if it is benign", "Imaging (MRI preferred), then a biopsy"],
    a: 3, why: "The notes answer with their guideline and then show the imaging and \"Management - Case 2: Biopsy; discussion at multidisciplinary tumor board\". A plum is under 5 cm, but this mass is tethered, and \"fixed\" is one of the suspicious features (rapid growth, pain, recurrent, deep, fixed, difficult location). A mass < 5 cm with a suspicious feature goes to imaging (MRI preferred, CT, rarely ultrasound) or a surgical expert before biopsy. “Excise it, since it is under 5 cm and asymptomatic” applies only to a mass < 5 cm with no suspicious features. “Fine needle aspiration, then excise if it is benign” uses fine needle aspiration, which is not widely used for primary diagnosis. A ignores the suspicious feature." });

  // note: LETTER REF; FLAG: "lymphadenoapthy" is the lecture's own spelling, copied as it is.
  Q2.sba({ id: "m10-msk-oncology-06", lec: L, ref: "#soft-tissue", src: ["new-msk-Q60"],
    q: "Case 3. 55 year old ♂ left thigh mass, neurofibromatosis. History: noticed past year; now a football, more than doubled in size; dull ache last 2-3 months, takes voltaren, continues to work; neurofibromatosis. Physical exam: obvious mass quadriceps; skin over intact, normal; size of cantaloupe; in muscle, tethered; no inguinal lymphadenoapthy. An MRI of the mass and a core biopsy are done.\nWhich of the following is the most likely diagnosis? (the lecture asks \"What Next?\" and answers it with its guideline; this asks for the diagnosis it gives instead, leaving it out of the stem)",
    options: ["Malignant peripheral nerve sheath tumour", "Well-differentiated liposarcoma (atypical lipomatous tumor)", "Neurofibroma", "Rhabdomyosarcoma"],
    a: 0, why: "The lecture: \"Sarcoma arising in the setting of neurofibromatosis, consistent with malignant peripheral nerve sheath tumour.\" Neurofibromatosis is a genetic predisposition to sarcoma (neurofibromin mutation), and the mass has every suspicious feature on the lecture's guideline: > 5 cm, more than doubled in a year, painful, deep (in muscle) and tethered. Neurofibroma (“Neurofibroma”: is the benign peripheral nerve tumour in the nomenclature table, and benign tumours have limited growth. A well-differentiated liposarcoma (“Well-differentiated liposarcoma (atypical lipomatous…”: is a fatty tumour (case 1's malignant alternative), not one arising from nerve in neurofibromatosis. Rhabdomyosarcoma (“Rhabdomyosarcoma”: is the malignant skeletal muscle tumour, one of the pediatric sarcomas." });

  // note: LETTER REF
  Q2.sba({ id: "m10-msk-oncology-07", lec: L, ref: "#soft-tissue", src: ["new-msk-Q61"],
    q: "Case 4. 55 year old ♂ with abdominal mass. History: ER visit for paresthesia's; ↑ abdominal girth; ↓ appetite, early satiety; 20 lb weight loss; N bowel movements; fatigue; otherwise well; no family hx. A CT scan shows a very large abdominal mass.\nWhich of the following is the most likely diagnosis?",
    options: ["Malignant peripheral nerve sheath tumour", "Spindle cell/pleomorphic lipoma", "Rhabdomyosarcoma", "Dedifferentiated liposarcoma"],
    a: 3, why: "The lecture: \"no biopsy needed - all agreed liposarcoma\" from the CT; it then names it a dedifferentiated liposarcoma (on MDM2 staining) and contrasts it with a well-differentiated liposarcoma, which recurs locally but does not metastasize distantly and can progress to a dedifferentiated liposarcoma, which can. ⚠ The lecture makes the final call between those two on pathology after resection; from the history and CT alone the lecture gets as far as \"liposarcoma\", which is why only one liposarcoma is offered. Rhabdomyosarcoma (“Rhabdomyosarcoma”: is the malignant skeletal muscle tumour, one of the pediatric sarcomas. A spindle cell/pleomorphic lipoma (“Spindle cell/pleomorphic lipoma”: is benign, case 1's diagnosis. A malignant peripheral nerve sheath tumour (“Malignant peripheral nerve sheath tumour”: is case 3's, a thigh sarcoma in neurofibromatosis." });

})();

/* 10.7 Understanding and Managing Chronic Pain · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-chronic-pain";
  Q2.sba({ id: "m10-chronic-pain-01", lec: L, ref: "#pathway", src: ["hippo-neuro-Q5"],
    q: "Which of the following statements regarding chronic neuropathic pain is FALSE?",
    options: ["Individuals affected often adopt pain-avoidant behaviours", "Pain is often perceived as being out of proportion and persistent despite resolution of the original injury", "Decreased sleep and appetite are common somatic symptoms of chronic pain-associated depression", "An individual with chronic neuropathic pain often describes their pain as sharp and stabbing in various locations", "Descending pain modulation pathways like norepinephrine and serotonin have reduced activity"],
    a: 3, why: "Chronic neuropathic pain can present similarly to nociceptive pain, but is generally described as having a burning, electrical, or pins and needles numbness quality." });

  Q2.sba({ id: "m10-chronic-pain-02", lec: L, ref: "#pathway", src: ["hippo-neuro-Q6"],
    q: "Jerry has had chronic long-standing back pain longer than you have been in practice. He had injured his back in a workplace incident over 20 years ago. You took him on from his now-retired previous family physician, who had always told Jerry to avoid bending his back to avoid aggravating the pain and injury further. Jerry considers himself a good patient and has always followed his doctor’s orders exactly as instructed, but is frustrated as he feels he has limited a significant portion of his life due to his injury. Which of the following statements should you NOT say to Jerry?",
    options: ["“I am truly sorry for all of the years you have suffered with your pain, and I am here to help”", "“Exercising and stretching your back may help you reduce your pain”", "“Your pain indicates that there is some ongoing tissue damage”", "“How is your mood?”", "“Your pain may actually be due to dysfunction in your brain’s perception of pain”"],
    a: 2, why: "It is likely that Jerry’s back injury healed long ago. His pain does not indicate ongoing tissue damage. It is instead likely due to dysfunction in his pain signal modulation. Exercising and flexibility training may improve his pain. Acknowledging his pain and what he has gone through is a decent thing to do. Many with chronic pain suffer from depression and anxiety and these should not be missed." });

  Q2.sba({ id: "m10-chronic-pain-03", lec: L, ref: "#pathway", src: ["hippo-neuro-Q7"],
    q: "Which of the following statements regarding pharmacologic modalities for managing chronic pain is NOT correct?",
    options: ["Antidepressants often require a higher dose for addressing patient mood disturbances compared to the dose required for addressing pain", "Long-term NSAID requires blood pressure monitoring", "The major side effect associated with anticonvulsant use is sedation", "Some components of the Opioid Risk Tool include family history of substance abuse, age 50-65, and psychological disease", "Cannabis strains with higher CBD:THC ratios may play a beneficial role in pain management"],
    a: 3, why: "The age group at greatest risk for opioid addiction is 16-45. Other risk factors are male, personal or family history of substance abuse, history of preadolescent sexual abuse, and psychological disease." });

  Q2.sba({ id: "m10-chronic-pain-04", lec: L, ref: "#pathway", src: ["hippo-neuro-Q9"],
    q: "Management of chronic pain requires a holistic approach that should involve collaboration with the patient, a multidisciplinary team, and is multimodal. Which of the following statements regarding management is FALSE?",
    options: ["Common components of cognitive behavioural therapy include training in effective communication and use of distraction", "It is best to prescribe pharmacologic agents in a step-wise approach", "Patients may benefit from meditation, which includes breathing and visualization techniques", "Cognitive behavioural therapy can be helpful individually as well as in groups", "Physical management modalities, like transcutaneous nerve stimulation (TENS), tend to provide significant improvement to pain"],
    a: 4, why: "Although they may be helpful for some patients to some degree, physical management modalities tend to only provide modest improvements to chronic pain." });

})();

/* 10.8 Psychological Factors in Chronic Pain · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-psych-chronic-pain";
  // note: LETTER REF
  Q2.sba({ id: "m10-psych-chronic-pain-01", lec: L, ref: "#fred", src: ["hippo-neuro-Q8"],
    q: "Which of the following definitions regarding chronic pain is incorrect?",
    options: ["In conversion disorder, there is incompatibility between the patient’s symptoms and their neurological condition", "A diagnosis of somatic symptom disorder requires one or more somatic symptoms that are distressing or disruptive; thoughts, feelings, or behaviours related to the somatic symptoms; and chronicity of 6 months or greater", "Medically unexplained symptoms are most common in neurology", "If a patient presents themselves as injured but does not appear to have any obvious reason or reward for doing so, this is known as malingering", "An adjustment disorder is described as emotional or behavioural symptoms that develop in response to a stressor, accompanied by out-of-proportion distress and/or impairment in function"],
    a: 3, why: "Malingering is when a patient is consciously acting to falsify their symptoms for external gain. The situation in “If a patient presents themselves as injured but does…” is more descriptive of a factitious disorder, where the patient is conscious of their behaviour but has no reward for doing so." });

  Q2.sba({ id: "m10-psych-chronic-pain-02", lec: L, ref: "#fred",
    q: "Fred, 48, hurt his back lifting 8 months ago. He is convinced his spine is 'crumbling', avoids all bending, has stopped work and now barely leaves the couch. His scans are unremarkable. Which model best explains his disability?",
    options: ["Fear-avoidance: catastrophizing led to fear, avoidance, disuse and depression", "Ongoing tissue damage proportional to his pain", "Factitious disorder", "Malingering for insurance money", "An undiagnosed inflammatory arthritis"],
    a: 0, why: "This is the fear-avoidance cycle: pain interpreted catastrophically ('crumbling spine') breeds fear of movement, avoidance, then deconditioning, low mood and disability — all without ongoing tissue damage. The exit is education that removes the fear so he can confront activity again, with pacing and graded exercise." });

  Q2.sba({ id: "m10-psych-chronic-pain-03", lec: L, ref: "#fred",
    q: "Hannah, 39, has had distressing widespread pain for a year. She thinks about it most of the day, checks her body constantly, and has seen six specialists. No cause has been found and nothing suggests the symptoms are feigned. What is the diagnosis?",
    options: ["Somatic symptom disorder", "Conversion disorder", "Factitious disorder", "Malingering", "Generalized anxiety disorder"],
    a: 0, why: "Distressing somatic symptoms plus excessive thoughts, feelings and behaviours devoted to them for more than 6 months is somatic symptom disorder — an unconscious process, not feigning. Conversion disorder needs motor or sensory symptoms incompatible with neurological disease; factitious and malingering involve conscious symptom production." });

  Q2.sba({ id: "m10-psych-chronic-pain-04", lec: L, ref: "#fred",
    q: "A claimant describes constant 10/10 back pain, but is seen carrying groceries without difficulty; his lawyer's letter notes a pending settlement. If his symptom reporting is consciously produced for the payout, what is the term?",
    options: ["Malingering", "Factitious disorder", "Somatic symptom disorder", "Conversion disorder", "Illness anxiety disorder"],
    a: 0, why: "Conscious production of symptoms for external gain — money, work avoidance, drugs — is malingering, which is not a mental disorder. Factitious disorder is also conscious production, but the gain is internal and unconscious: occupying the sick role. Somatic symptom and conversion disorders involve no conscious production at all." });

  Q2.sba({ id: "m10-psych-chronic-pain-05", lec: L, ref: "#fred",
    q: "Fred asks what will actually help him get his life back. Along with treating his low mood, which plan does the lecture recommend?",
    options: ["Collaborative SMART goals aimed at management, CBT, pacing, graded exercise, and return to work before 12 weeks", "Rest until the pain has fully resolved, then return to work", "Escalating opioids until function returns", "A letter supporting permanent disability to remove financial stress", "Repeat imaging every few months for reassurance"],
    a: 0, why: "Chronic pain management is multimodal and starts with the patient: collaborative SMART goals framed as management, not cure; CBT for the catastrophizing; pacing and graded exercise to rebuild tolerance; and early return to work — before 12 weeks — as secondary prevention, because the odds of ever returning fall steeply after that." });
})();

/* 10.9 Pediatric Orthopedics · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-peds-ortho";
  // SKIPPED (pairing/unkeyed/free): hippo-msk-Q55, new-msk-Q127, new-msk-Q128, new-msk-Q137, new-msk-Q138, new-msk-Q207, new-msk-Q208, new-msk-Q227, new-msk-Q228, new-msk-Q230, new-msk-Q250, new-msk-Q251, new-msk-Q252, new-msk-Q253, new-msk-Q254, new-msk-Q255, new-msk-Q256, new-msk-Q258, new-msk-Q259, new-msk-Q260, new-msk-Q261, new-msk-Q262, new-msk-Q263, new-msk-Q264
  Q2.sata({ id: "m10-peds-ortho-01", lec: L, ref: "#different", src: ["hippo-msk-Q34"],
    q: "Erin is a 8 year old girl presenting with thoracic scoliosis angled at 23°. What are the possible treatment strategies for her? (select all that apply)",
    options: ["Education and monitoring", "Spine orthosis", "NSAIDS for pain", "Surgical intervention"],
    a: [0, 1, 3], why: "Consider surgery since she has multiple risk factors for progression (girl, premenarchal, thoracic spine). Pain is rarely a presenting feature for scoliosis." });

  Q2.sba({ id: "m10-peds-ortho-02", lec: L, ref: "#different", src: ["hippo-msk-Q56"],
    q: "Which of the following is incorrect about pediatric conditions related to limp?",
    options: ["The main treatment for avascular necrosis of the proximal femoral head (epiphysis) is close observation (along with activity restriction and NSAIDs/Tylenol) because it will resolve on its own.", "Slipped capital femoral epiphysis involves the femur shifting posteriorly and inferiorly.", "Transient synovitis requires non-urgent xray and hip ultrasound for diagnosis.", "Males are more affected than females for leg calve perthes, slipped capital femoral epiphysis AND transient synovitis."],
    a: 2, why: "Transient synovitis is a clinical diagnosis based on history." });

  // note: LETTER REF
  Q2.sba({ id: "m10-peds-ortho-03", lec: L, ref: "#different", src: ["new-msk-Q55"],
    q: "14 y.o. male. Acute onset right hip pain while participating in 100m dash at school track meet. Antalgic limp, anterior hip pain. Hip radiographs are taken.\nWhich of the following is the most likely diagnosis?",
    options: ["Overuse apophysitis", "Apophyseal avulsion fracture", "Osteochondritis dissecans", "Slipped capital femoral epiphysis"],
    a: 1, why: "The reveal follows the case: \"Avulsion Fractures - can occur at any apophysis; bones growing fast, muscle/tendon under tension - quick burst of activity/contraction pulls it off! Common: pelvis, 5th MT, medial epicondyle; treatment is often non-surgical.\" A sudden burst (a sprint) giving acute anterior hip pain in a growing teenager is that mechanism, at the pelvis. Overuse apophysitis (“Overuse apophysitis”: is the gradual-onset traction injury the notes turn to next (Osgood-Schlatter, Sinding-Larsen, Sever's), not an acute event. Osteochondritis dissecans (“Osteochondritis dissecans”: is a repetitive-movement loss of blood flow under the articular cartilage, not a sudden injury at a tendon attachment. Slipped capital femoral epiphysis (“Slipped capital femoral epiphysis”: is listed among the hip causes of a limp, and is not what this case is teaching." });

  // note: LETTER REF
  Q2.sba({ id: "m10-peds-ortho-04", lec: L, ref: "#different", src: ["new-msk-Q56"],
    q: "Case - 15 mos with LLD. Pelvic radiographs are shown.\nWhich of the following is the most likely diagnosis? (stem is slide 55; the deck poses no question, and the diagnosis comes from the section the case sits in, slides 49-56)",
    options: ["Physiologic genu varum", "Growth arrest after a Salter-Harris V injury", "Developmental dysplasia of the hip", "Plastic deformation of the femur"],
    a: 2, why: "The case sits inside the developmental dysplasia of the hip section, between the Ortolani test and \"DDH Management\". A leg length discrepancy is one of the exam findings the lecture lists for it (Galeazzi test), and at 15 months the Barlow and Ortolani tests are no longer reliable (\"unreliable > 3-6 months old\"), so the hip was not caught by them. At this age the management is no longer the Pavlik harness (up to 6 months) but closed reduction and spica cast, or open reduction ± osteotomies. Physiologic genu varum (“Physiologic genu varum”: is normal from birth to 2 years and is symmetric; asymmetry is one of its warning signs. Growth arrest after a Salter-Harris V injury (“Growth arrest after a Salter-Harris V injury”: can cause a leg length discrepancy, but there is no injury here. Plastic deformation (“Plastic deformation of the femur”: is a bowing fracture after trauma." });

  Q2.sata({ id: "m10-peds-ortho-05", lec: L, ref: "#different", src: ["workbook-msk-Q10"],
    q: "What are the Red Flags of abnormal gait in a child? (Select all that apply)",
    options: ["Symmetrical presentation", "Progressive", "Leg length discrepancy", "Pain", "Deformity", "No other suspected condition"],
    a: [1, 2, 3, 4], why: "“Symmetrical presentation” and “No other suspected condition” are wrong because they are the reassuring versions of two red flags — it is asymmetry and a suspected related condition that are the red flags, not symmetry and the absence of one." });

  Q2.sba({ id: "m10-peds-ortho-06", lec: L, ref: "#different", src: ["workbook-msk-Q3"],
    q: "Exaggerated lateral curvature of the spine is:",
    options: ["Lordosis", "Kyphosis", "Scoliosis", "Lateral curveosis"],
    a: 2, why: "Scoliosis is the lateral curvature. Lordosis — increased anterior curvature; either excessive lumbar curvature or reduced cervical curvature Kyphosis — increased posterior curvature, normally used of exaggerated thoracic curvature \"Lateral curveosis\" is not a real term." });

  // note: LETTER REF
  Q2.sba({ id: "m10-peds-ortho-07", lec: L, ref: "#different", src: ["workbook-msk-Q51"],
    q: "Which of the following are involved in the 'Ponsetti treatment'?",
    options: ["Weekly manipulations with casting to correct varus foot deformities", "Achilles tendon lengthening to correct equinus ankle positioning", "Post-operative casting and bracing", "This is treatment for cases of talipes equinovarus", "All of the above"],
    a: 4, why: "Options A-C describe the steps of the Ponseti treatment, and “This is treatment for cases of talipes equinovarus” correctly names the condition — talipes equinovarus ( clubfoot )." });

  // note: LETTER REF
  Q2.sba({ id: "m10-peds-ortho-08", lec: L, ref: "#different", src: ["workbook-msk-Q52"],
    q: "Which of the following about the natural history and etiology of club foot is correct?",
    options: ["The natural history includes progressive worsening of deformity and stiffness with gradual loss of ambulation", "The etiology like calcaneovarus and metatarsus adductus is related to intrauterine positioning rather than genetics", "This condition appears to be more prevalent among females", "All of the above are correct"],
    a: 0, why: "That is the correct description of the natural history of congenital talipes equinovarus. “The etiology like calcaneovarus and metatarsus adduc…” is the substantive error: there are many etiological theories for clubfoot — arrested embryologic development, neurologic causes, muscular fibrosis — and there is some relationship with polygenic multifactorial inheritance, so it cannot be attributed to intrauterine positioning alone the way calcaneovarus and metatarsus adductus can." });

  Q2.sba({ id: "m10-peds-ortho-09", lec: L, ref: "#different", src: ["workbook-msk-Q53"],
    q: "In the analysis and description of curvature in a scoliosis patient requires the following except:",
    options: ["Location", "Spinal level", "Direction", "Magnitude", "Ruling out any anatomical abnormalities (i.e. from trauma or tumours)", "All of the above are required"],
    a: 5, why: "All of the above are required. What each term means when describing a scoliosis curve: Location — whether the vertex of the curve is cervical, thoracic or lumbar Spinal level — the actual levels the curvature spans Direction — whether the concavity points right or left Magnitude — the number of degrees Abnormalities — is there a fracture cause or tumour driving the curvature that could be addressed" });

  Q2.sba({ id: "m10-peds-ortho-10", lec: L, ref: "#different", src: ["workbook-msk-Q54"],
    q: "Which of the following are not a risk factor for further progression of scoliosis.",
    options: ["Onset at an older physiologic age", "Girls are at greater risk", "Thoracic are at greater risk than lumbar", "Larger curves are at greater risk than smaller curves"],
    a: 0, why: "Patients who are physiologically older have less skeletal bone growth remaining, and therefore less potential for progression of scoliosis through asymmetric bone growth. Progression risk tracks remaining growth — so younger onset is the risk, not older." });

  Q2.sba({ id: "m10-peds-ortho-11", lec: L, ref: "#different", src: ["workbook-msk-Q55"],
    q: "A 16-year-old patient comes to you with complaints of a rib hump that was noticed during a physiotherapy session for a shoulder injury she had. You complete a neurological examination which is normal as well as characterize her spinal curvature. You note a Right Thoracic curve from level T7-T12 with a 34-degree curve. The most appropriate treatment would be:",
    options: ["No treatment required", "Follow the person with annual radiologic examination to assess progression", "Bracing treatment", "Surgery"],
    a: 2, why: "Bracing. Patients with 30-40 degrees of curve are recommended to have bracing treatment, with the main goal of preventing further progression (not of correcting the existing curve). Her 34° falls squarely in that band. See scoliosis ." });

  // note: LETTER REF
  Q2.sba({ id: "m10-peds-ortho-12", lec: L, ref: "#different", src: ["workbook-msk-Q80"],
    q: "A 13-year-old boy presents to the emergency department with hip pain and an abnormal gait. Imaging reveals a femoral head displacement, which was not initially evident on plain radiographs. The patient has a BMI of 35, and is undergoing hormonal therapy for a pre-existing medical condition. Which of the following management options is most appropriate for this patient?",
    options: ["Observation and follow-up imaging in 4 weeks", "Non-weight bearing with crutches and physical therapy", "Surgical reduction and internal fixation of the hip", "Encourage weight loss and activity modification"],
    a: 2, why: "This is SCFE , and the stem's two risk factors — high BMI and hormonal therapy — are what flag it. Surgical reduction and internal fixation is typically required for moderate to severe cases, to prevent further displacement and degenerative arthritis. “Non-weight bearing with crutches and physical therapy” may be appropriate for some cases, and A for mild ones — but the pain and abnormal gait here suggest a moderate to severe case. “Encourage weight loss and activity modification” is beneficial for overall health and future prevention but is not sufficient treatment for an acute SCFE." });

  Q2.sba({ id: "m10-peds-ortho-13", lec: L, ref: "#different", src: ["workbook-msk-Q81"],
    q: "A 4-year-old girl presents to the clinic with a history of frequent falls and difficulty with balance. She also complains of leg pain at night that is relieved by rubbing. On physical exam, she has a waddling gait and is unable to stand on one leg. Which of the following is the most likely diagnosis?",
    options: ["Legg-Calve-Perthes disease", "Developmental dysplasia of the hip", "Juvenile idiopathic arthritis", "Osteogenesis imperfecta", "Slipped capital femoral epiphysis"],
    a: 0, why: "Legg-Calvé-Perthes disease (LCPD) is a non-traumatic condition of the hip joint in children, occurring when blood flow to the femoral head is interrupted, leading to bone death and subsequent deformation. Symptoms: hip or groin pain, limping, difficulty with mobility. Nighttime pain relieved by rubbing is a classic feature. Children may have a waddling gait and be unable to stand on one leg. DDH , JIA , osteogenesis imperfecta and SCFE can present similarly — the history and exam here are what favour LCPD. Note the age contrast with Q80: LCPD in a 4-year-old, SCFE in a 13-year-old." });

})();

/* 10.10 Physical Activity Prescription · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-physical-activity";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q64, new-msk-Q65
  // note: LETTER REF; FLAG: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 10 - Physical Activity Prescription , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sata({ id: "m10-physical-activity-01", lec: L, ref: "#case", src: ["hippo-msk-Q45"],
    q: "How does physical activity affect the cardiovascular system? Check all that are correct.",
    options: ["Increases oxygen uptake", "Decreases blood pressure during exercise", "Increases blood viscosity", "Improves endothelial function"],
    a: [0, 3], why: "From 10 - Physical Activity Prescription. The lecture lists the cardiovascular benefits of regular activity: ↑ oxygen uptake, ↑ oxygen utilization, ↑ endothelial function, ↑ plasma volume and ↓ blood viscosity, with ↑ stroke volume, ↓ resting heart rate and ↓ blood pressure on the heart side. “Increases oxygen uptake”, “Improves endothelial function” are on that list verbatim. “Decreases blood pressure during exercise” fails on the word during : the ↓ BP is a chronic training effect. Acutely, blood pressure rises with exertion, which is why the notes require BP under 180/100 before starting and warn that strenuous resistance work can push LV pressure over 300 mmHg. “Increases blood viscosity” is the reverse of the lecture: viscosity falls." });

  Q2.sba({ id: "m10-physical-activity-02", lec: L, ref: "#case", src: ["hippo-msk-Q46"],
    q: "Akbar is a 56 year old patient interested in adding physical activity to his lifestyle. He comes to you for advice because he is fairly sedentary and has a history of hypertension, with average readings of 185/100. Which of the following would you NOT recommend?",
    options: ["Isometric exercises", "An ACE inhibitor", "Prolonged warmup and cool-down", "At least one rest day per week", "Calcium channel blockers"],
    a: 0, why: "ACE inhibitor or calcium channel blocker will help control Akbar’s hypertension to make exercise safe. Including a warmup of 15minutes and a cool-down of 10minutes is an important consideration for patients with hypertension. One rest day per week will help Akbar avoid injury. Isometric exercises, overhead exercises and supine exercises are not recommended for patients with hypertension." });

})();
