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
