/* 9.2 Clinical Approach to the Wrist & Hand, Part 2 · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-wrist-and-hand-2";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q206, new-msk-Q282, new-msk-Q283
  Q2.sba({ id: "m9-wrist-and-hand-2-01", lec: L, ref: "#median", src: ["hippo-msk-Q19"],
    q: "A patient presents to clinic with loss of sensation over palmar aspect of digit 2 and 3 of right hand. The patient has a history of repetitive strain work as a factory worker and has a positive tunnel sign upon percussion of carpal tunnel. This leads you to suspect median nerve neuropathy. However, you are a smart medical student and know that a C6 radiculopathy is also on the differential for this patient. Which of the following clinical findings, if present, would be more consistent with a C6 radiculopathy and causes you to question your initial diagnosis of median nerve neuropathy.",
    options: ["The patient reports that the area of sensory loss over the palmar aspect of digit 2 and 3 is well defined", "Weakness of biceps flexion and wrist extension", "Wasting of thenar muscles and inability to oppose thumb", "Loss of dexterity of 2nd and 3rd digit"],
    a: 1, why: "Biceps and wrist flexion are part of the C6 myotome which would be impaired if there was injury at the C6 nerve root as would be caused by a radiculopathy. All the rest are findings that would be consistent with a median nerve neuropathy at the wrist (more suggestive here due to positive tinel sign at the carpal tunnel area)." });

  // note: WHY SHORT/EMPTY
  Q2.sba({ id: "m9-wrist-and-hand-2-02", lec: L, ref: "#median", src: ["hippo-msk-Q20"],
    q: "Which of the following statements about the ulnar nerve is false",
    options: ["The most common site on injury for the ulnar nerve is at the medial epicondyle of the elbow", "Deep branch of the ulnar nerve innervates the hypothenar muscles, dorsal and palmar interossei, and deep head flexor pollicis brevis", "Damage to the ulnar nerve may result in loss of sensation on the palmar and dorsal aspect of the lateral 1.5 digits", "Ulnar nerve also runs with ulnar artery in Guyon’s canal"],
    a: 2, why: "False because the ulnar nerve supplies the MEDIAL 1.5 digits, palmar and dorsal — not lateral. The rest are true: it is most often injured behind the medial epicondyle, its deep branch supplies the hypothenar muscles, interossei and the deep head of flexor pollicis brevis, and it runs with the ulnar artery through Guyon's canal." });

  Q2.sba({ id: "m9-wrist-and-hand-2-03", lec: L, ref: "#median", src: ["hippo-msk-Q26"],
    q: "Jon Hamilton, a 19-year-old man comes to the ER because of right wrist pain and swelling 2 hours after falling on an outstretched hand while skateboarding trying to impress his Ram Ranch™ roommates Aaron and Devin. His right wrist is swollen and tender; range of motion is limited by pain. There is tenderness to palpation in the area between the tendons of the abductor pollicis longus, extensor pollicis brevis, and extensor pollicis longus muscle. His thumb can be opposed actively toward the other fingers. Muscle strength of the right hand is decreased. Which of the following is the most likely diagnosis?",
    options: ["Colles fracture", "Transscaphoid perilunate dislocation", "Trapezium fracture", "Scaphoid fracture"],
    a: 3, why: "Scaphoid fractures typically occur following a fall on an outstretched hand. If pain occurs in the anatomical snuffbox (area between the tendons of the abductor pollicis longus, extensor pollicis brevis, and extensor pollicis longus muscle) after trauma, the injury should be treated as a scaphoid fracture until proven otherwise to prevent possible complications such as avascular necrosis and bone nonunion." });

  Q2.sba({ id: "m9-wrist-and-hand-2-04", lec: L, ref: "#median", src: ["hippo-msk-Q30"],
    q: "One day while preparing dinner, Mohamed Aly a second year medical student suffers a cut to the thenar aspect of his left hand while cuting vegetables. After the initial bleeding is controlled he notices that sensation over the thenar aspect and central palm is decreased. Which nerve did he injure?",
    options: ["Palmar cutaneous branch of the median nerve", "Digital branch of the median nerve", "Radial cutaneous nerve", "Pollicis cutaneous nerve"],
    a: 0, why: "The palmar branch of the median nerve can be commonly injured with cuts to the thenar aspect of the palm." });

  Q2.sba({ id: "m9-wrist-and-hand-2-05", lec: L, ref: "#median", src: ["new-msk-Q100"],
    q: "A 53-year-old right-handed man who works in an automotive parts factory has had 3 months of gradual pins and needles over the radial side of the hand, worse overnight and whenever he uses the hand, and the hand feels clumsy. He has chronic widespread pain in his neck, shoulders and both forearms, smokes a pack a day and drinks 7 drinks a week. There is nothing to see. Both the medial and lateral epicondyles are tender, and range of motion is full. Tinel's test over the wrist and Phalen's manoeuvre both bring on tingling in the fingers. Pulses are intact, pinprick is reduced over the lateral hand, strength is intact throughout the arm, and reflexes are intact.\nWhich diagnosis best explains his numbness and tingling?",
    options: ["C6 radiculopathy", "Carpal tunnel syndrome", "Ulnar neuropathy at the elbow", "Lateral epicondylosis"],
    a: 1, why: "The session's reveal is carpal tunnel syndrome, with epicondylosis alongside it. Its differential starts from the fact that an objective loss of sensation points strongly to a nerve, where subjective tingling alone has a wide differential. The lecture's picture of CTS is numbness and tingling in the median territory, often predominantly at night, worse with the wrist bent, median function above the wrist normal, and perhaps Tinel's and Phalen's signs. C6 radiculopathy is the main differential; his symptoms are reproduced at the wrist, and strength and reflexes are intact. EMG and nerve conduction studies are what separate the two. Ulnar neuropathy gives tingling into the ring and little fingers and a Tinel sign at the elbow; his loss is on the radial side. Epicondylosis explains his tender epicondyles, but a tendon does not reduce pinprick." });

  Q2.sba({ id: "m9-wrist-and-hand-2-06", lec: L, ref: "#median", src: ["new-msk-Q101"],
    q: "The 53-year-old factory worker above has tingling over the radial hand, worse at night, positive Tinel's and Phalen's signs at the wrist, reduced pinprick over the lateral hand, and tender medial and lateral epicondyles.\nWhich investigation should be ordered?",
    options: ["MRI of the cervical spine now", "Plain X-rays of the wrist and hand", "Ultrasound of both elbows now", "Nerve conduction studies and EMG"],
    a: 3, why: "The session's plan: EMG/NCS to confirm CTS (abnormalities only in the median territory), and no investigations required for the elbow. The lecture gives EMG and nerve conduction studies three jobs here: nerve versus muscle or bone, CTS versus C6, and how severe the nerve damage is. A cervical MRI chases C6, which the nerve studies are the way to exclude. Nothing in the history suggests a fracture or other bony cause. Epicondylosis is a clinical diagnosis; the session orders nothing for the elbow." });

  Q2.sba({ id: "m9-wrist-and-hand-2-07", lec: L, ref: "#median", src: ["new-msk-Q102"],
    q: "The 53-year-old factory worker's nerve studies confirm carpal tunnel syndrome. His strength is intact.\nWhat is the most appropriate initial management of his carpal tunnel syndrome?",
    options: ["Carpal tunnel release", "A course of oral anti-inflammatories", "A rigid wrist splint worn overnight", "Corticosteroid injection of the tunnel"],
    a: 2, why: "The session's plan for CTS: education (a compressed nerve at the wrist, typically very treatable), relative rest (can he rotate tasks at work?) and overnight splinting. The lecture's order is the same: education → a rigid wrist-hand orthosis worn overnight only → corticosteroid injection → carpal tunnel release. Release is for CTS that is refractory to splinting or severe at the outset (weak, with a bad EMG/NCS); he is neither. The session lists no drug treatment for CTS; a topical anti-inflammatory is offered only for the epicondylosis. Injection is the next step after the orthosis, not the first. The session's last word on the case: your patient is a person. His work is part of the problem and part of the plan." });

  // flag: Built from the Schulich Reviews high-yield slide on carpal tunnel syndrome versus C6 radiculopathy; checked against the upper-year note 01.2 - Clinical Approach to the Wrist and Hand - PART 2.
  Q2.sba({ id: "m9-wrist-and-hand-2-08", lec: L, ref: "#median", src: ["reviews-msk-Q20"],
    q: "A 50-year-old woman has numbness of the thumb and index finger. Which finding most favours C6 radiculopathy over carpal tunnel syndrome?",
    options: ["Symptoms that wake her at night", "A positive Phalen sign", "Weakness of thumb abduction and opposition", "Symptoms worse with wrist flexion", "Numbness extending up the lateral forearm"],
    a: 4, why: "In carpal tunnel syndrome, median nerve function proximal to the wrist is normal, so sensory change stays in the hand; symptoms are nocturnal and worse with wrist flexion or extension, with Tinel/Phalen positive and possible thumb (LOAF) weakness. C6 radiculopathy extends to the lateral forearm and weakens the wrist extensors. EMG/NCS distinguishes the two." });

  Q2.sba({ id: "m9-wrist-and-hand-2-09", lec: L, ref: "#median", src: ["workbook-msk-Q18"],
    q: "Dorsal interossei muscles _____ the fingers and the palmar interossei _____ the fingers.",
    options: ["Flex, Extend", "Extend, Flex", "Adduct, Abduct", "Abduct, Adduct"],
    a: 3, why: "Abduct, adduct. Mnemonic: DAB-PAD — Dorsal interossei ABduct (DAB); Palmar interossei ADduct (PAD)." });

  Q2.sba({ id: "m9-wrist-and-hand-2-10", lec: L, ref: "#median", src: ["workbook-msk-Q35"],
    q: "A patient come to you with a painful fingertip and blood pooled under the nail that spans over half of the nail bed. What is the proper management?",
    options: ["Tell them to take Tylenol", "Splint the finger", "Remove the nail", "X-ray the finger tip"],
    a: 2, why: "Remove the nail — for two reasons: to check for laceration under the nail and to relieve pressure. The \">half the nail bed\" threshold in the stem is what makes this a subungual hematoma requiring drainage rather than observation." });

  Q2.sba({ id: "m9-wrist-and-hand-2-11", lec: L, ref: "#median", src: ["workbook-msk-Q36"],
    q: "A patient comes to you following a soccer game where a soccer ball was kicked up striking the end of their index finger head on. On examination the finger is swollen and they have lost the ability to keep the DIP in an extended position. Function of the rest of the finger, while hindered by swelling, appears to be normal. What is this injury called and how do you manage it?",
    options: ["Boutonnière deformity and it is managed with surgery", "Mallet finger and it is managed with radiologic imaging and splinting in an extended position", "Jersey finger and it is managed with radiologic imaging, grip and finger extension exercises", "Trigger finger and it is a self-limiting condition"],
    a: 1, why: "Mallet finger — loss of DIP extension after a direct blow to the fingertip. Management is continuous extension for 6-8 weeks. Surgery has been used but is often not necessary; it becomes an option for patients whose injury becomes chronic and fails splinting. Contrast the named deformities: Boutonnière is loss of PIP extension; Jersey finger is loss of DIP flexion (FDP avulsion); trigger finger is catching on flexion (see Q38)." });

  Q2.sba({ id: "m9-wrist-and-hand-2-12", lec: L, ref: "#median", src: ["workbook-msk-Q38"],
    q: "A 55-year-old man comes to you with complaints of his 3rd and 4th digits clicking when he flexes and extends his fingers. He is currently limiting his flexion in order to avoid reaching the point where the clicking occurs because he has had incidents where his fingers lock and it is very painful to unlock them. This has resulted in him not being able to manage his duties at work as a manual labourer. What is the most appropriate management?",
    options: ["Splint in extension for two weeks", "Nothing", "Inject steroids into the area to try and relieve pain/swelling", "Refer to surgery"],
    a: 2, why: "This is trigger finger , and the question is really about where on the escalation ladder this patient sits: “Nothing” (nothing) is reasonable when it is not painful, the patient is not pushing for therapy, and function is unaffected — but his work is affected. “Inject steroids into the area to try and relieve pai…” (steroid injection) is reasonable because he wants further treatment and his function is impaired. “Refer to surgery” (surgery) — surgical release of the flexor tendon sheath — is for patients who have failed a trial of steroid injection and remain impaired." });

})();
