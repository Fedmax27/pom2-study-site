/* msk-w8: bundled from qbank/data/v2/src/ by qbank/tools/bundle_v2.py. Edit the src files, not this one. */

/* 8.1 Brachial Plexus · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-brachial-plexus";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q123, new-msk-Q280, new-msk-Q281, workbook-msk-Q61, workbook-msk-Q85
  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 01 - Anatomy of the Brachial Plexus , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "m8-brachial-plexus-01", lec: L, ref: "#overview", src: ["hippo-msk-Q4"],
    q: "A patient comes into your office after falling on their elbow while playing sports, now complaining about numbness and tingling with their pinky. What spinal roots is the affected nerve originated from?",
    options: ["C5-T1", "C5-C7", "C8-T1", "C7"],
    a: 2, why: "From 01 - Anatomy of the Brachial Plexus. A blow to the elbow with numbness in the little finger is the ulnar nerve at the \"funny bone\", behind the medial epicondyle. The ulnar nerve comes off the medial cord, so it carries only C8 and T1 (the inferior trunk). “C5-T1” (C5-T1) is the whole plexus, and the roots of the median and radial nerves, not the ulnar. “C5-C7” (C5-C7) is the lateral-cord pattern (e.g., musculocutaneous), which spares the little finger. “C7” (C7) is a single root whose dermatome is the middle finger, not the fifth." });

  Q2.sata({ id: "m8-brachial-plexus-02", lec: L, ref: "#overview", src: ["module-msk-Q47"],
    q: "A 43 year old man presents to the clinic with his wrist in a flexed position. Upon physical exam you find he cannot extend his wrist. You suspect there may be an injury to his radial nerve. If this nerve is damaged, which of the following nerve roots may be implicated? (select all that apply)",
    options: ["C5", "C6", "C7", "C8", "T1"],
    a: [0, 1, 2, 3, 4], why: "Nd “T1”. All of the nerve roots of the brachial plexus (C5-T1) contribute to the Radial Nerve" });

  Q2.sba({ id: "m8-brachial-plexus-03", lec: L, ref: "#overview", src: ["workbook-msk-Q12"],
    q: "Which of these muscles is innervated by the musculocutaneous nerve?",
    options: ["Triceps", "Pectoralis major", "Trapezius", "Coracobrachialis"],
    a: 3, why: "The musculocutaneous nerve (roots C5, C6, C7) innervates the anterior compartment of the arm: coracobrachialis, biceps brachii and brachialis. The triceps is posterior compartment ( radial nerve )." });

  // note: WHY SHORT/EMPTY; FLAG: The key restates the option and stops. The pairing to remember is that the radial artery dives deep (through the first dorsal interosseous space) while the ulnar artery stays superficial.
  Q2.sba({ id: "m8-brachial-plexus-04", lec: L, ref: "#overview", src: ["workbook-msk-Q14"],
    q: "Blood is supplied to the hand through the _____ and _____ arteries which are the dominant suppliers of the _____ palmar arch and the _____ palmar arch respectively.",
    options: ["Radial, Ulnar, Superficial, Deep", "Radial, Ulnar, Deep, Superficial", "Ulnar, Radial, Deep, Superficial", "None of the above"],
    a: 1, why: "The radial artery is the dominant supply of the deep palmar arch and the ulnar artery of the superficial palmar arch. The two arches anastomose with each other, which is why the hand usually survives a single-vessel injury." });

  Q2.sba({ id: "m8-brachial-plexus-05", lec: L, ref: "#overview", src: ["workbook-msk-Q15"],
    q: "The nerve supply of the posterior compartment of the forearm is:",
    options: ["Axillary nerve", "Ulnar nerve", "Median nerve", "Radial nerve"],
    a: 3, why: "The radial nerve — via its posterior interosseous branch — supplies the posterior (extensor) compartment of the forearm. Compare Q12 (musculocutaneous → anterior compartment of the arm ) and Q61 (radial nerve lesion → wrist drop)." });

  Q2.sata({ id: "m8-brachial-plexus-06", lec: L, ref: "#overview", src: ["workbook-msk-Q65"],
    q: "Ms. S, a 25-year-old female, sees you in your family clinic for right arm pain that has been bothering her for 2 months. Which of the following symptoms would lead you to believe that she has neuropathic pain? (Choose 5 answers)",
    options: ["Shooting pain", "Crushing pain/tightness", "Dull aching pain", "Dizziness", "Tingling/numbness", "Diminished sensation", "Analgesia", "Burning pain", "Hyperalgesia", "Allodynia"],
    a: [0, 4, 7, 8, 9], why: "Symptoms of neuropathic pain : Shooting pain Tingling/numbness (also known as paresthesias) Burning pain Hyperalgesia — pain beyond expectation in response to a normally painful stimulus Allodynia — pain in response to a normally non-painful stimulus Note that “Diminished sensation” (diminished sensation) and “Analgesia” (analgesia) are negative sensory phenomena — they can accompany nerve injury but are not the pain symptoms the question asks for. “Crushing pain/tightness” and “Dull aching pain” are nociceptive descriptors (compare Q11)." });

  // flag: The source gave the letter and no reasoning. This explanation is reasoned from 01 - Anatomy of the Brachial Plexus and 04 - Neurovascular Supply of the Proximal Upper Extremity and 07.1 - Anatomy of the Neurovascular Supply of the Distal Upper Extremity and 07.2 - Clinical Approach to the Neurovascular Supply of the Distal Upper Extremity , not transcribed from an answer key. Check it against the lecture before relying on it.; FLAG: The stem said the weak muscles were those innervated by the median nerve, then asked which nerve was affected. It now names only the muscles; 07.1 - Anatomy of the Neurovascular Supply of the Distal Upper Extremity (Week 8) puts pronator teres, flexor pollicis longus and the index and middle finger half of flexor digitorum profundus on the median nerve, and the ring and little finger half on the ulnar. Key unchanged. Reader report #496.
  Q2.sba({ id: "m8-brachial-plexus-07", lec: L, ref: "#overview", src: ["workbook-msk-Q86"],
    q: "A 25-year-old female patient presents to the clinic with numbness and tingling in her right arm and hand. She reports that the symptoms are worse at night and interfere with her sleep. On examination, you note weakness of flexor pollicis longus, of flexor digitorum profundus to the index and middle fingers, and of pronator teres. Which nerve is most likely affected in this patient?",
    options: ["Radial nerve", "Ulnar nerve", "Median nerve", "Axillary nerve"],
    a: 2, why: "The median nerve . From 07.1 - Anatomy of the Neurovascular Supply of the Distal Upper Extremity. The median nerve supplies pronator teres directly, and its anterior interosseous branch supplies flexor pollicis longus and the lateral half of flexor digitorum profundus (index and middle fingers). The lecture gives the nerve two compression sites: between the heads of pronator teres at the elbow ( pronator syndrome ) and under the flexor retinaculum at the wrist ( carpal tunnel syndrome ). All three weak muscles are supplied above the carpal tunnel, so the lesion is proximal, even though night-time paresthesia sounds like carpal tunnel. “Radial nerve” fails: the radial nerve supplies the extensors (wrist drop), none of the listed flexors. “Ulnar nerve” fails: the ulnar nerve supplies the medial half of flexor digitorum profundus (ring and little fingers) and the hand intrinsics, not flexor pollicis longus or pronator teres. “Axillary nerve” fails: the axillary nerve supplies deltoid and teres minor at the shoulder." });

})();

/* 8.2 Clinical Approach to the Muscles of the Shoulder · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-muscles-of-the-shoulder";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q113, new-msk-Q220, workbook-msk-Q71
  Q2.sba({ id: "m8-muscles-of-the-shoulder-01", lec: L, ref: "#back-review", src: ["hippo-msk-Q13"],
    q: "You perform a physical exam on a patient has been complaining of progressive shoulder pain and they report a positive painful arc test. Which muscle is most likely implicated?",
    options: ["Infraspinatus", "Teres minor", "Both “Infraspinatus” and “Teres minor”", "Supraspinatus", "Both “Infraspinatus” and “Supraspinatus”"],
    a: 3, why: "A positive painful arc test is suggestive of supraspinatus impingement" });

  Q2.sba({ id: "m8-muscles-of-the-shoulder-02", lec: L, ref: "#back-review", src: ["hippo-msk-Q6"],
    q: "Which of the following physical exam findings is most consistent with bicipital tendonpathy?",
    options: ["Postive Speed’s test", "Postive Hawkin’s Test", "Positive Neer’s test", "Negative Yergasen’s test"],
    a: 0, why: "Postive Speed’s and Yergasen’s tests indicate bicepital tenonopathy. Positive Neer’s and Hawkin’s tests indicate rotator cuff impingement." });

  // flag: Built from the Schulich Reviews high-yield slide on rotator cuff disease staging; checked against the upper-year note 02.2 - Clinical Approach to the Muscles of the Shoulder.
  Q2.sba({ id: "m8-muscles-of-the-shoulder-03", lec: L, ref: "#back-review", src: ["reviews-msk-Q10"],
    q: "A 47-year-old painter has had shoulder pain with overhead work for a year despite education, NSAIDs and physiotherapy. MRI shows an inflamed but structurally intact rotator cuff (stage I). Which procedure fits this stage?",
    options: ["Rotator cuff repair", "Reverse shoulder arthroplasty", "Arthroscopic capsulectomy", "Inferior capsular shift", "Subacromial decompression"],
    a: 4, why: "Rotator cuff disease: stage I intact but inflamed, stage II partial-thickness defect, stage III full-thickness defect with the humeral head migrating up, and cuff arthropathy when the head abuts the acromion. Surgery (for ongoing pain, weakness or acute injury) is subacromial decompression for stage I, cuff repair for II-III, and arthroplasty for arthropathy." });

  Q2.sba({ id: "m8-muscles-of-the-shoulder-04", lec: L, ref: "#back-review", src: ["workbook-msk-Q8"],
    q: "A patient with moderate-severe shoulder pain, limited shoulder movement, and a normal X-ray, and no trauma presents to your office. Which of the following conditions is associated with this patient's presentation?",
    options: ["Gout", "Diabetes Mellitus", "Rheumatic Arthritis", "Systemic Lupus"],
    a: 1, why: "This patient likely has adhesive capsulitis (frozen shoulder) — pain, restricted movement, normal x-ray, no trauma — which is commonly associated with diabetes mellitus." });

})();

/* 8.3 Clinical Approach to the Muscles of the Arm · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-muscles-of-the-arm";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q94
  Q2.sba({ id: "m8-muscles-of-the-arm-01", lec: L, ref: "#compartments", src: ["hippo-msk-Q14"],
    q: "A 35-year-old professional athlete presents to your office with anterior shoulder pain that gets worse with shoulder flexion and elbow flexion. The patient has no sensory symptoms. Which structure is most likely impinged?",
    options: ["Biceps brachii (short head tendon)", "Biceps brachii (long head tendon)", "Musculocutaneous nerve", "Both “Biceps brachii (short head tendon)” and “Biceps brachii (long head tendon)”", "None of the above"],
    a: 1, why: "This presentation is most consistent with proximal biceps tendinopathy in which the tendon of the long head of the biceps becomes impinged." });

  Q2.sba({ id: "m8-muscles-of-the-arm-02", lec: L, ref: "#compartments", src: ["hippo-msk-Q5"],
    q: "Which of the following is TRUE about rotator cuff disease classification and management?",
    options: ["Stage I is indicated by a partial thickness tear", "Stage II is indicated by a full thickness tear", "Stage III can be treated with physiotherapy", "Stage IV is usually treated with arthroplasty"],
    a: 3, why: "Stage I: no structural defects; II: partial tear; III: full tear." });

  Q2.sba({ id: "m8-muscles-of-the-arm-03", lec: L, ref: "#compartments", src: ["new-msk-Q93"],
    q: "A 45-year-old man who works for a moving company felt a \"pop\" in his anterior elbow while lifting a refrigerator a day ago. The pain is severe, throbbing and deep, worse with any elbow movement and better with ice, and he has bruising over the front of the elbow. He smokes a pack a day and drinks 8 beers a week. There is a visible change in the contour of the arm; the bottom of the \"lump\" and the bruise are tender, and the antecubital fossa feels \"empty\". Active elbow flexion and supination are reduced, passive range is full, and full extension hurts a little. Pulses are normal and sensation is intact apart from around the bruise. Shoulder flexion 4/5, elbow flexion 4/5, supination 4/5, everything else 5/5. The biceps reflex is absent; brachioradialis and triceps reflexes are 2+.\nWhich of the following is the most likely diagnosis?",
    options: ["Musculocutaneous nerve injury", "Long head of biceps tendon rupture", "Distal biceps tendon rupture", "Fracture of the humeral shaft"],
    a: 2, why: "The session concludes a complete distal biceps tendon rupture. Its differential sorts weakness or loss of active range without sensory changes into tendon, bone or joint, and nerve; with normal sensation the tendon heads the list. The \"pop\" on a heavy lift, the bruise, the change in muscle contour and an empty antecubital fossa place the tear at the elbow, and the biceps supinates and flexes the elbow, which are the movements he has lost. The musculocutaneous nerve would weaken the same muscles, but it also ends as the lateral cutaneous nerve of the forearm, and his sensation is intact. A proximal (long head) rupture gives anterior shoulder pain, is often degenerative in older patients, and usually leaves the arm functional. Passive range is full and nothing points to the bone; the session's X-ray is only to rule out an avulsion." });

  Q2.sba({ id: "m8-muscles-of-the-arm-04", lec: L, ref: "#compartments", src: ["new-msk-Q95"],
    q: "The 45-year-old mover above, with a complete distal biceps tendon rupture confirmed on ultrasound, is otherwise well and uses his arm for heavy lifting at work.\nWhat is the most appropriate management?",
    options: ["A sling, then physiotherapy, and reassessment at six weeks", "A corticosteroid injection at the anterior elbow", "Rest, ice and pain control until the swelling settles", "Early referral to orthopedics for surgical repair"],
    a: 3, why: "The session: \"This is a surgical problem unless there's a reason for it not to be\" (a much older patient, comorbidities, not using the arm functionally), and the referral is a limited-time offer. The distal tendon retracts and scars to the surrounding tissue soon after it ruptures, so primary reattachment gets harder with every week and may come to need a graft. A distal rupture is rare but has consequences: poor supination and weak flexion. “A sling, then physiotherapy, and reassessment at six…”. RICE and pain control are part of the plan, but only alongside the referral; waiting six weeks spends the repair window. Nothing in the plan injects a torn tendon. Contrast the proximal rupture, which is usually still functional and typically managed without surgery." });

  // flag: Built from the Schulich Reviews high-yield slide on proximal biceps tendinopathy and SLAP lesions; checked against the upper-year note 03.2 - Clinical Approach to the Muscles of the Arm.
  Q2.sba({ id: "m8-muscles-of-the-arm-05", lec: L, ref: "#compartments", src: ["reviews-msk-Q11"],
    q: "A 22-year-old baseball pitcher has anterior shoulder pain, worse with shoulder and elbow flexion while the forearm is supinated. You suspect a tear of the superior glenoid labrum (SLAP lesion). Which investigation is most appropriate?",
    options: ["MR arthrogram", "Plain shoulder x-ray", "Nerve conduction studies", "CT of the shoulder", "Bone scan"],
    a: 0, why: "The long head of biceps originates on the supraglenoid tubercle and superior labrum, so labral problems cause biceps symptoms. Ultrasound assesses the tendon, cuff and bursa, but an MR arthrogram is ordered when a SLAP lesion is suspected." });

})();

/* 8.4 Neurovascular Supply of the Proximal Upper Extremity · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-neurovascular-supply";
  Q2.sba({ id: "m8-neurovascular-supply-01", lec: L, ref: "#arteries", src: ["hippo-msk-Q15"],
    q: "Following a motor vehicle accident, a patient is unable to extend their arm or forearm. The patient is also unable to fully abduct their shoulder. Which of the following structures has most likely been damaged?",
    options: ["Lateral cord", "Posterior cord", "Medial cord", "Ansa cervicalis"],
    a: 1, why: "The symptoms presented here suggest injury to the posterior cord from which both the axillary and radial nerves originate." });

  // note: LETTER REF; FLAG: The key stands. 04 - Neurovascular Supply of the Proximal Upper Extremity (Week 8) teaches both circumflex humeral arteries round the surgical neck of the humerus, with the posterior one running with the axillary nerve; 05.1 - Anatomy of the Proximal Upper Extremity (Week 7) gives the axillary nerve as the nerve a surgical neck fracture threatens. The explanation now cites both, and the stem's typo is fixed. Reader report #479.
  Q2.sba({ id: "m8-neurovascular-supply-02", lec: L, ref: "#arteries", src: ["hippo-msk-Q16"],
    q: "A 25-year-old got injured during a soccer game. The patient experiences significant pain and is unable to fully abduct their shoulder. X-ray of the shoulder joint shows damage to the proximal humerus. Which of the following structures have most likely been damaged?",
    options: ["Axillary nerve", "Anterior circumflex humeral artery", "Posterior circumflex humeral artery", "Both “Axillary nerve” and “Anterior circumflex humeral artery”", "Both “Axillary nerve” and “Posterior circumflex humeral artery”"],
    a: 4, why: "Weak abduction after a proximal humerus injury points to the surgical neck, where the axillary nerve winds round the bone to reach deltoid. 05.1 - Anatomy of the Proximal Upper Extremity (Week 7): a surgical neck fracture threatens the axillary nerve. 04 - Neurovascular Supply of the Proximal Upper Extremity (Week 8): the anterior and posterior circumflex humeral arteries both encircle the surgical neck, and the posterior circumflex humeral artery runs with the axillary nerve, so the nerve and that artery are injured together. The anterior circumflex humeral artery (“Anterior circumflex humeral artery”, both “Axillary nerve” and “Anterior circumflex humeral artery”: does not travel with the nerve." });

  Q2.sba({ id: "m8-neurovascular-supply-03", lec: L, ref: "#arteries", src: ["hippo-msk-Q27"],
    q: "Liam LeClair, a 24-year-old man, comes to the walk-in clinic with Right shoulder pain after an innertube waterpolo game. He states he heard a “pop” and then immediately felt 8/10 pain when an absolute bomb was blocked in his hand by Bonnie while he was throwing at team Lee’s goalie in the last 15 seconds of the game. He is stable, and sitting stoically in the exam room. Upon inspection his right shoulder appears slightly abducted and externally rotated. The acromion appears prominent, and there is loss of the normal rounded appearance of the shoulder. He resists all movement due to pain. You perform an assessment of his right arm’s neurovascular status, which nerve are you most worried about ?",
    options: ["Radial nerve", "Musculocutaneous nerve", "Axillary nerve", "Ulnar nerve"],
    a: 2, why: "The Axillary nerve is most commonly damaged nerve in an anterior shoulder dislocation." });

  Q2.sba({ id: "m8-neurovascular-supply-04", lec: L, ref: "#arteries", src: ["new-msk-Q98"],
    q: "The 22-year-old's shoulder is relocated in the ER under conscious sedation, and the post-reduction X-rays look good. On re-examination he has numbness over the deltoid, otherwise intact sensation, and shoulder abduction is 3/5; every other movement is 5/5.\nWhich nerve has been injured?",
    options: ["Axillary nerve", "Suprascapular nerve", "Musculocutaneous nerve", "Radial nerve"],
    a: 0, why: "The session: the axillary nerve is the most common nerve injury after a shoulder dislocation, giving the \"sergeant's patch\" of numbness and weak abduction. The axillary nerve (posterior cord, C5, C6) supplies the deltoid and teres minor and the skin over the deltoid, and a dislocation, usually anterior and inferior, puts it at risk. This is why the reduction is followed by re-examining neurovascular status before he goes home. The suprascapular nerve supplies supraspinatus, which only starts abduction, and gives no patch of skin over the deltoid. The musculocutaneous nerve supplies the front of the arm (elbow flexion, supination) and the lateral forearm skin. The radial nerve would weaken elbow, wrist and finger extension, which are normal." });

})();

/* 8.5 Osteology of the Distal Upper Extremity & Clinical Approach to the Elbow · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-osteology-and-elbow";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q192
  Q2.sba({ id: "m8-osteology-and-elbow-01", lec: L, ref: "#bones", src: ["hippo-msk-Q17"],
    q: "A few weeks after falling on their elbow, your patient presents with a hot, swollen and tender elbow. What is the most appropriate next step?",
    options: ["Aspirate the joint to rule out Olecranon bursitis", "Reassure the patient and prescribe NSAIDs for pain", "Order an MRI of the joint", "None of the above"],
    a: 0, why: "Given the inflammatory symptoms, aspirating the joint would be the most appropriate next step here." });

  // note: LETTER REF; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 05.2 - Clinical Approach to the Elbow , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "m8-osteology-and-elbow-02", lec: L, ref: "#bones", src: ["hippo-msk-Q8"],
    q: "Which of the following statements is FALSE regarding elbow dislocation?",
    options: ["Anterior dislocation is more common than posterior dislocation", "The most common mechanism of the injury is falling onto outstretched hand", "Ulnar nerve is most of concern during a typical elbow dislocation", "One of the complications to watch for is the compartment syndrome of the forearm"],
    a: 0, why: "Posterior dislocaions are the most common. From 05.2 - Clinical Approach to the Elbow. The embedded elbow dislocation note says posterior dislocation is most common, so the statement that anterior is more common is the false one. “The most common mechanism of the injury is falling o…” is true: the typical mechanism is a FOOSH (or bracing in a car crash). “Ulnar nerve is most of concern during a typical elbo…” is true: of the nerves, the ulnar nerve is the one the note singles out, as it runs right behind the medial epicondyle. “One of the complications to watch for is the compart…” is true: compartment syndrome is listed with capsule rupture, ligament tears and broken skin, which is why the note calls it an emergency." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.; FLAG: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "m8-osteology-and-elbow-03", lec: L, ref: "#bones", src: ["module-msk-Q65"],
    q: "Your favourite anatomy professor was playing with her 2-year old while enjoying some down time, and held her by her hands while she \"walked up\" into her arms. Immediately afterwards, her 2-year old complained that \"my arm hurt\". Physical examination revealed the girl cradling her right arm in a semi-prone position against her body and she will not use it to eat her favourite snack or to colour. What is your diagnosis?",
    options: ["Supracondylar fracture of the humerus", "Radial head subluxation (nursemaid's elbow)", "Posterior elbow dislocation", "Clavicle fracture", "Lateral condyle fracture of the humerus"],
    a: 1, why: "Axial traction on an extended, pronated arm pulls the radial head out from under the annular ligament: radial head subluxation, or nursemaid's elbow, classic in toddlers swung or lifted by the hands. The child cradles the arm in semi-pronation and refuses to use it. Fractures and dislocations follow falls or direct trauma and bring swelling, deformity and point tenderness." });

  Q2.sba({ id: "m8-osteology-and-elbow-04", lec: L, ref: "#bones", src: ["module-msk-Q66"],
    q: "Your favourite anatomy professor was playing with her 2-year old while enjoying some down time, and held her by her hands while she \"walked up\" into her arms. Immediately afterwards, her 2-year old complained that \"my arm hurt\". Physical examination revealed the girl cradling her right arm in a semi-prone position against her body and she will not use it to eat her favourite snack or to colour.\nKnowing the diagnosis (as you do!), what is the required treatment for this pathology?",
    options: ["Surgical management", "Relative rest, RICE", "Casting", "NSAIDs", "Closed reduction"],
    a: 4, why: "Explanation - This young lady has a \"nursemaid’s elbow\" or a dislocation of the radial head. Closed reduction is the definitive treatment." });

  // flag: Built from the Schulich Reviews high-yield slide on radial head subluxation; checked against the upper-year note 05.2 - Clinical Approach to the Elbow.
  Q2.sba({ id: "m8-osteology-and-elbow-05", lec: L, ref: "#bones", src: ["reviews-msk-Q14"],
    q: "A 3-year-old girl started crying and stopped using her left arm after her father lifted her by the hand. She holds the arm flexed against her body. There is no swelling or deformity. What is the most appropriate management?",
    options: ["Elbow x-ray series before any manoeuvre", "Long-arm cast for 3 weeks", "Open reduction in the OR", "Reduce with pronation and extension", "Sling and review in 1 week"],
    a: 3, why: "Nursemaid's elbow: the radial head slips out of the annular ligament after traction on the arm. It is rare after age 5, more common in girls and on the left. The presentation is classic, so imaging is only needed to rule out another injury; closed reduction by pronation and extension, with no cast or splint." });

  // flag: Built from the Schulich Reviews high-yield slide on elbow dislocation; checked against the upper-year note 05.2 - Clinical Approach to the Elbow.
  Q2.sba({ id: "m8-osteology-and-elbow-06", lec: L, ref: "#bones", src: ["reviews-msk-Q15"],
    q: "A 30-year-old man falls onto his outstretched hand and sustains a posterior elbow dislocation. Which nerve is at particular risk with this injury?",
    options: ["Radial nerve", "Axillary nerve", "Musculocutaneous nerve", "Femoral nerve", "Ulnar nerve"],
    a: 4, why: "Elbow dislocation after a FOOSH is usually posterior and is an emergency: it risks capsule and ligament tears, nerve injury (especially the ulnar nerve) and compartment syndrome. Management is closed reduction and a splint at 90 degrees, or ORIF." });

  // flag: Built from the Schulich Reviews high-yield slide on septic olecranon bursitis; checked against the upper-year note 05.2 - Clinical Approach to the Elbow.; FLAG: The key stands. 05.2 - Clinical Approach to the Elbow (Week 8): infected olecranon bursitis, with erythema and systemic signs, is aspirated and treated with antibiotics. The explanation opened with the conservative care for benign bursitis, which read as the answer; it now explains the septic case first and why each other option is wrong. Reader report #488.
  Q2.sba({ id: "m8-osteology-and-elbow-07", lec: L, ref: "#bones", src: ["reviews-msk-Q16"],
    q: "A 50-year-old roofer has a swollen olecranon bursa after a scrape on the elbow. The skin is red and hot and his temperature is 38.4 °C. What is the most appropriate next step?",
    options: ["Aspirate the bursa and start antibiotics", "Pad the elbow and avoid leaning on it for now", "Inject corticosteroid into the bursa", "Elective bursectomy", "Oral NSAIDs and review in 2 weeks"],
    a: 0, why: "This bursitis is infected: the skin is red and hot after a scrape, and he has a fever. 05.2 - Clinical Approach to the Elbow (Week 8): \"bad\" olecranon bursitis is the infected kind, with erythema and systemic signs, and it is aspirated and treated with antibiotics, with incision and drainage if needed. “Pad the elbow and avoid leaning on it for now” and “Oral NSAIDs and review in 2 weeks”: padding, modified activity and analgesia are for the benign bursitis of a single or repeated knock, with no redness or fever. They would leave an infection untreated. “Inject corticosteroid into the bursa”: a steroid injected into an infected bursa makes the infection worse. “Elective bursectomy”: bursectomy is considered for infected or chronic bursitis that fails treatment, not as the first step." });

})();

/* 8.6 Clinical Approach to the Muscles of the Distal Upper Extremity · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-muscles-of-the-forearm";
  // note: LETTER REF; FLAG: The stem said resisted elbow extension, which provokes triceps tendinopathy (B), not lateral epicondylitis. 06.2 - Clinical Approach to the Muscles of the Distal Upper Extremity (Week 8) gives pain on resisted middle finger extension, with or without wrist extension, for lateral epicondylitis, so the stem now says wrist extension and A is the one answer. Option C's misspelling is also fixed. Reader report #490.
  Q2.sba({ id: "m8-muscles-of-the-forearm-01", lec: L, ref: "#organization", src: ["hippo-msk-Q18"],
    q: "A patient presents to your office with pain in their elbow. On physical exam, the pain gets worse with resisted wrist extension and resisted middle finger extension. What is the most likely diagnosis?",
    options: ["Lateral epicondylitis", "Triceps tendinopathy", "Medial epicondylitis", "None of the above"],
    a: 0, why: "06.2 - Clinical Approach to the Muscles of the Distal Upper Extremity (Week 8): lateral epicondylitis is a tendinosis of extensor carpi radialis brevis at the common extensor origin, with pain just distal to the lateral epicondyle that is reproduced by resisted extension of the middle finger and of the wrist. Medial epicondylitis (“Medial epicondylitis”: hurts on resisted wrist flexion and pronation. Triceps tendinopathy (“Triceps tendinopathy”: is posterior elbow pain from the muscle that extends the elbow, so resisted elbow extension, not wrist or finger extension, would provoke it." });

  Q2.sba({ id: "m8-muscles-of-the-forearm-02", lec: L, ref: "#organization", src: ["hippo-msk-Q9"],
    q: "Which of the following statements is TRUE regarding medial epicondylitis and lateral epicondylitis?",
    options: ["Medial epicondylitis is the tendinopathy at the common extensor origin", "Lateral epicondylitis can produce pain with passive stretch of wrist extension", "Medial epicondylitis can produce pain with resisted wrist extension", "Lateral epicondylitis is more common with the age group of 30’s-40’s"],
    a: 3, why: "Medial epicondylitis is at the common flexor origin and can produce pain with passive stretch of wrist extension, and resisted wrist flexion; lateral epicondylitis is at the common extensor origin and can produce pain with passive stretch of wrist flexion, and resisted wrist extension." });

  // flag: Built from the Schulich Reviews high-yield slide on lateral epicondylosis; checked against the upper-year note 06.2 - Clinical Approach to the Muscles of the Distal Upper Extremity.
  Q2.sba({ id: "m8-muscles-of-the-forearm-03", lec: L, ref: "#organization", src: ["reviews-msk-Q12"],
    q: "A 38-year-old carpenter has lateral elbow pain just distal to the lateral epicondyle. Gripping and resisted wrist extension reproduce the pain. Which tendon is most often involved?",
    options: ["Flexor digitorum superficialis tendon", "Extensor carpi radialis brevis", "Distal biceps brachii", "Distal triceps brachii", "Pronator teres"],
    a: 1, why: "Tennis elbow (lateral epicondylosis) is a tendinosis at the common extensor origin, most often extensor carpi radialis brevis: 30s-40s, usually occupational. Pain with resisted wrist extension, passive wrist flexion, gripping and supination." });

  // flag: Built from the Schulich Reviews high-yield slide on medial epicondylosis; checked against the upper-year note 06.2 - Clinical Approach to the Muscles of the Distal Upper Extremity.
  Q2.sba({ id: "m8-muscles-of-the-forearm-04", lec: L, ref: "#organization", src: ["reviews-msk-Q13"],
    q: "A 45-year-old golfer has pain at the medial epicondyle. Which manoeuvre is most likely to reproduce his pain?",
    options: ["Resisted wrist extension and supination", "Passive wrist flexion", "Resisted wrist flexion and pronation", "Resisted elbow extension", "Valgus stress at 30 degrees"],
    a: 2, why: "Medial epicondylosis (golfer's elbow) is a tendinopathy of the common flexor origin: pain with resisted wrist flexion and pronation, and with passive wrist extension. Resisted extension and passive flexion point to the lateral (extensor) side." });

  // flag: Built from the Schulich Reviews high-yield slide on distal biceps tendon rupture; checked against the upper-year note 06.2 - Clinical Approach to the Muscles of the Distal Upper Extremity.
  Q2.sba({ id: "m8-muscles-of-the-forearm-05", lec: L, ref: "#organization", src: ["reviews-msk-Q43"],
    q: "A 45-year-old man feels a pop in the front of his elbow while lifting a heavy box. He has bruising, a bulge in the upper arm, and weak forearm supination. What is the most appropriate next step?",
    options: ["Physiotherapy with eccentric loading", "Corticosteroid injection at the elbow", "Refer to orthopedics", "Sling for 6 weeks, then review", "Reassure; it heals without treatment"],
    a: 2, why: "Distal biceps rupture is rare, often acute with a pop, ecchymosis, a Popeye deformity and poor supination; rupture needs an orthopedic consult (the review calls it urgent). Proximal long-head ruptures are more common, degenerative and still functional, and are usually managed non-surgically." });

})();

/* 8.7 Clinical Approach to the Neurovascular Supply of the Distal Upper Extremity · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-neurovascular-forearm";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q107, new-msk-Q219, new-msk-Q284
  Q2.sba({ id: "m8-neurovascular-forearm-01", lec: L, ref: "#arteries", src: ["hippo-msk-Q10"],
    q: "A 35-year old patient presents to your office with right-sided back pain mainly. The pain radiates to the posterior thigh. It gets worse with extension and is relieved with flexion. The patient has no sensory symptoms or other red flags. What is the most likely diagnosis?",
    options: ["L5 radiculopathy", "Facteogenic pain in the lumbar spine", "Facetogenic pain the sacral spine", "Cauda equina syndrome", "None of the above"],
    a: 1, why: "This presentation (pain that is aggravated by extension and relieved with flexion) is consistent with facetogenic pain of the lumbar spine" });

  Q2.sba({ id: "m8-neurovascular-forearm-02", lec: L, ref: "#arteries", src: ["hippo-msk-Q28"],
    q: "You ordered bloodwork for a patient, the phlebotomist is preparing to draw blood from their arm. Which vein is the most likely spot for venous access?",
    options: ["Cephalic vein", "Median cubital vein", "Greater saphenous vein", "Dorsal venous network"],
    a: 1, why: "Median cubital vein is the most common venous access spot for phlebotomy" });

  // note: LETTER REF; FLAG: The source keyed B, C, G; the bank now scores B, C.
  // The question asks which actions he cannot perform. 03.1 - Anatomy of the Muscles of the Arm (Week 8) teaches biceps brachii, supplied by the musculocutaneous nerve, as a strong supinator, so a radial nerve palsy leaves supination weak but possible. He loses elbow extension (triceps) and wrist extension (06.1 - Anatomy of the Muscles of the Distal Upper Extremity), so the key is B and C. Reader report #443.
  Q2.sata({ id: "m8-neurovascular-forearm-03", lec: L, ref: "#arteries", src: ["module-msk-Q73"],
    q: "A 26 year old man presents for follow-up post-ACL reconstruction. During the appointment he mentions that his 'arm feels funny' after using crutches for six weeks. During the assessment of his arm, the physician suspects crutch compression of the nerve running through the axilla behind the brachial artery, down to the spiral groove. Which of the following actions could he not perform? (select all that apply)",
    options: ["Abduction of the arm", "Extension of the elbow", "Extension of the wrist", "Flexion of the elbow", "Flexion of the wrist", "Pronation of the forearm", "Supination of the forearm"],
    a: [1, 2], why: "This is the radial nerve, which crutches compress in the axilla, above its branches to triceps. 03.1 - Anatomy of the Muscles of the Arm (Week 8): the radial nerve supplies triceps behind the arm, so he cannot extend the elbow (“Extension of the elbow”: . 06.1 - Anatomy of the Muscles of the Distal Upper Extremity (Week 8): the posterior forearm, all radial, extends the wrist, so he has a wrist drop and cannot extend the wrist (“Extension of the wrist”: . “Supination of the forearm”: the posterior forearm also supinates through supinator, but 03.1 makes biceps brachii, on the musculocutaneous nerve, a strong supinator. Supination is weak, not lost. “Abduction of the arm” is deltoid (axillary nerve); “Flexion of the elbow” is brachialis and biceps (musculocutaneous); “Flexion of the wrist” and “Pronation of the forearm” are the anterior forearm (median and ulnar). All are spared." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m8-neurovascular-forearm-04", lec: L, ref: "#arteries", src: ["module-msk-Q74"],
    q: "A 31 year old male complains of numbness in his hand after a rugby game. After an EMG it is clear that he injured the nerve that courses posterior to his medial epicondyle. Describe the distribution of sensory loss he would experience.",
    options: ["Over the lateral 3.5 digits and palm of the hand", "Over the lateral aspect of the thumb", "Over the lateral forearm", "Over the medial 1.5 digits and palm of the hand", "Over the medial forearm"],
    a: 3, why: "The nerve behind the medial epicondyle is the ulnar nerve, which supplies the medial 1.5 digits and medial palm. The lateral 3.5 digits and palm belong to the median nerve, the lateral forearm to the lateral antebrachial cutaneous nerve, and the medial forearm to the medial antebrachial cutaneous nerve — a separate branch of the medial cord, which is why forearm sensation is spared in an ulnar nerve injury at the elbow." });

  // flag: Built from the Schulich Reviews high-yield slide on ulnar neuropathy at the elbow; checked against the upper-year note 07.2 - Clinical Approach to the Neurovascular Supply of the Distal Upper Extremity.
  Q2.sba({ id: "m8-neurovascular-forearm-05", lec: L, ref: "#arteries", src: ["reviews-msk-Q17"],
    q: "A 45-year-old office worker has numbness and tingling in the ring and little fingers, worst on waking. Tinel sign is positive at the medial elbow and there is no weakness. What is the best initial management?",
    options: ["Rigid wrist-hand orthosis worn at night only", "Night towel splint to limit elbow flexion", "Oral gabapentin", "Ulnar nerve transposition", "Corticosteroid injection at the wrist"],
    a: 1, why: "Ulnar neuropathy at the elbow (cubital tunnel) comes from leaning on the elbow, direct trauma, prolonged flexion during sleep, or nerve subluxation. It is reversible: avoid pressure and hyperflexion (towel splint or elbow pad overnight). Medications are not helpful; neurolysis or transposition is for failure. A wrist orthosis is the carpal tunnel treatment." });

})();

/* 8.8 Clinical Approach to the Wrist & Hand, Part 1 · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-wrist-and-hand-1";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q10, new-msk-Q11, new-msk-Q12, new-msk-Q13
  Q2.sba({ id: "m8-wrist-and-hand-1-01", lec: L, ref: "#joints", src: ["hippo-msk-Q7"],
    q: "A patient has recently suffered from a mid-shaft humorous facture. Which of the following complications is the LEAST concerned of?",
    options: ["Malunion of humerus", "Nonunion of humerus", "Radial nerve injury", "Median nerve injury"],
    a: 3, why: "Radial nerve is more prone to injury during humerus fracture due to its close proximity to the bone. Malunion and nonunion are the common complications that should be watched for with all fractures." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m8-wrist-and-hand-1-02", lec: L, ref: "#joints", src: ["module-msk-Q76"],
    q: "While picking up trash, a 18 year old girl, slices the palm of her hand resulting in a lesion of only her recurrent median nerve. Which of the following movements of the thumb would she lose?",
    options: ["Abduction", "Adduction", "Flexion of the distal phalanx", "Opposition"],
    a: 3, why: "The recurrent branch of the median nerve supplies the thenar muscles: opponens pollicis, abductor pollicis brevis and the superficial head of flexor pollicis brevis. Opposition is lost outright. Abduction is partly rescued by abductor pollicis longus (radial nerve), adduction is ulnar (adductor pollicis), and flexion of the distal phalanx is flexor pollicis longus, whose anterior interosseous supply leaves the median nerve in the forearm, not the palm." });

  // flag: Built from the Schulich Reviews high-yield slide on occult scaphoid fracture; checked against the upper-year note 08.2 - Clinical Approach to the Wrist and Hand - PART 1.
  Q2.sba({ id: "m8-wrist-and-hand-1-03", lec: L, ref: "#joints", src: ["reviews-msk-Q18"],
    q: "A 20-year-old man falls onto his outstretched hand. He has swelling and tenderness in the anatomical snuffbox. Wrist and scaphoid x-rays are normal. What is the most appropriate management?",
    options: ["Reassure him that it is a sprain", "Open reduction and screw fixation", "Immobilize and arrange CT or MRI", "Wrist fusion", "Tensor bandage and NSAIDs only"],
    a: 2, why: "The scaphoid is the most commonly fractured carpal bone and x-rays can look normal. Its blood supply is retrograde, so a missed fracture risks non-union and osteonecrosis. If FOOSH plus swelling and tenderness, treat it as fractured and follow up with CT or MRI." });

  // flag: Built from the Schulich Reviews high-yield slide on scaphoid fracture management; checked against the upper-year note 08.2 - Clinical Approach to the Wrist and Hand - PART 1.
  Q2.sba({ id: "m8-wrist-and-hand-1-04", lec: L, ref: "#joints", src: ["reviews-msk-Q19"],
    q: "A 24-year-old woman has a scaphoid fracture after a fall. CT shows a displaced fracture through the proximal pole. What is the most appropriate management?",
    options: ["Short-arm cast alone", "Closed reduction and casting", "Primary wrist fusion", "Surgical fixation", "Removable splint and early motion"],
    a: 3, why: "Undisplaced and distal-pole scaphoid fractures are casted. Displaced and proximal-pole fractures go to surgery (screw fixation), because the retrograde blood supply leaves the proximal pole prone to non-union and osteonecrosis." });

})();
