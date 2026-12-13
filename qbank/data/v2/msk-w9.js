/* msk-w9: bundled from qbank/data/v2/src/ by qbank/tools/bundle_v2.py. Edit the src files, not this one. */

/* 9.1 Upper Limb Radiology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-upper-limb-radiology";
  Q2.sba({ id: "m9-upper-limb-radiology-01", lec: L, ref: "#basics", src: ["new-msk-Q14"],
    q: "A patient presents with a large swelling at the elbow. On the lateral elbow radiograph the osseous structures are normal, and there is a well-defined, low-density oval mass within the soft tissues, causing anterior displacement of the overlying soft tissues. Which of the following is the most likely diagnosis? (stem assembled from the lecture, leaving out the caption and annotation that name the diagnosis; the lecture poses no question)",
    options: ["Joint effusion", "Olecranon bursa swelling", "Giant cell tumour of bone", "Lipoma"],
    a: 3, why: "The module's own reveal (page 46): based on its low density and well-defined appearance, the mass was suspected to be a large lipoma, later confirmed with CT or MRI. Its lesson is that normal-looking bones do not exclude pathology, so the soft tissues must always be checked. Joint effusion shows as the posterior fat pad sign (a visible posterior fat pad, always abnormal) inside the joint, not as a soft-tissue mass displacing tissue anteriorly. Olecranon bursa swelling sits over the posterior olecranon (the bursa swells with inflammation or bleeding), not in the anterior soft tissues. Giant cell tumour of bone is a lesion of the bone itself: an expanded bone with a large lytic lesion and thinned cortex (the module's example is in the distal radius). Here the bones are normal." });

  Q2.sba({ id: "m9-upper-limb-radiology-02", lec: L, ref: "#basics", src: ["new-msk-Q97"],
    q: "The 22-year-old volleyball player above has an AP film of the shoulder that shows the humeral head out of the glenoid.\nWhich view must also be taken before you can say which way it has dislocated?",
    options: ["A Grashey view", "A repeat AP view", "A scapular Y view", "A clavicle series"],
    a: 2, why: "The session's films are missing a view, and its point is that the scapular Y view is what shows the dislocation is anterior. The lecture: you need more than one view to tell the direction, and the Y-view tells anterior (humeral head under the coracoid) from posterior (farther from it). The Grashey view is part of the standard shoulder series, but the lecture gives the job of setting the direction to the Y-view. A second AP shows the same single plane again. The injury is at the glenohumeral joint; nothing points to the clavicle." });

})();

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

/* 9.3 Clinical Approach to the Hip Joint · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-hip-joint";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q193, new-msk-Q229, new-msk-Q265, new-msk-Q267, new-msk-Q270
  // note: WHY SHORT/EMPTY
  Q2.sba({ id: "m9-hip-joint-01", lec: L, ref: "#pelvis", src: ["module-msk-Q83"],
    q: "During the 1990 NFL playoff’s Bo Jackson was tackled causing his hip to dislocate posteriorly. Following surgery and rehab it was discovered that Jackson had avascular necrosis of the femoral head and he ultimately required a hip replacement. Which of the following arteries was likely disrupted resulting in the avascular necrosis?",
    options: ["Artery of the ligament to the head of the femur", "Medial Circumflex Femoral Artery", "Lateral Circumflex Femoral Artery", "Profunda Femoris Artery"],
    a: 1, why: "The medial circumflex femoral artery provides most of the blood supply to the femoral head through retinacular branches that run up the neck; a posterior dislocation tears them, causing avascular necrosis. The artery in the ligament of the head is a minor source in adults, and the lateral circumflex femoral artery contributes much less." });

  Q2.sba({ id: "m9-hip-joint-02", lec: L, ref: "#pelvis", src: ["module-msk-Q84"],
    q: "A 86 year old male presents to the emergency department by ambulance. He had a fall in his apartment and was unable to get up due to pain in his left hip. Despite assistance, he has been unable to weight bear on his left leg. You suspect the patient has fractured their left hip. When you enter the exam room, what would be the typical position you would expect to find the patient’s left leg.",
    options: ["Left hip extended, adducted and externally rotated", "Left hip flexed, abducted and internally rotated", "Left hip abducted and externally rotated", "Left hip adducted and internally rotated"],
    a: 2, why: "The typical leg position one would expect to see is the affected leg appears shortened and is held in an abducted and externally rotated position." });

  // flag: Built from the Schulich Reviews high-yield slide on hip fracture examination; checked against the upper-year note 03.2 - Clinical Approach to the Hip Joint.
  Q2.sba({ id: "m9-hip-joint-03", lec: L, ref: "#pelvis", src: ["reviews-msk-Q21"],
    q: "An 84-year-old woman cannot get up after a fall at home and has groin pain. Which appearance of the affected leg is most typical of a hip fracture?",
    options: ["Shortened, externally rotated, abducted", "Lengthened, internally rotated, adducted", "Shortened, internally rotated, adducted", "Normal length, neutral rotation", "Lengthened, externally rotated, adducted"],
    a: 0, why: "Hip fracture (proximal femur): acute groin pain, worse with movement, unable to bear weight. On look the leg is shortened, externally rotated and abducted; feel for hip tenderness; move shows painful ROM (log roll). Check distal pulses and sciatic nerve function." });

  // flag: Built from the Schulich Reviews high-yield slide on why the patient fell; checked against the upper-year note 03.2 - Clinical Approach to the Hip Joint.
  Q2.sba({ id: "m9-hip-joint-04", lec: L, ref: "#pelvis", src: ["reviews-msk-Q22"],
    q: "An 82-year-old man has a displaced femoral neck fracture after he \"found himself on the floor\". Besides the pelvis and hip x-rays, which investigation best addresses why he fell?",
    options: ["MRI of the hip", "ECG and troponin", "CT of the pelvis", "Repeat hip x-ray views", "Knee x-ray"],
    a: 1, why: "In a hip fracture you want to know the fracture type (AP and lateral pelvis/hip x-ray, CT if x-ray is negative and suspicion is high) and why they fell, since a fall in an older adult is rarely purely mechanical: CBC, electrolytes, troponin, ECG (arrhythmia, MI) and chest x-ray (pneumonia)." });

  Q2.sba({ id: "m9-hip-joint-05", lec: L, ref: "#pelvis", src: ["workbook-msk-Q13"],
    q: "Which femoral fracture location would put a patient at greatest risk of avascular necrosis and which artery would it be endangering?",
    options: ["Hip dislocation – endangering the foveolar", "Subtrochanteric – endangering the cervical arteries", "Femoral neck – endangering the circumflex arteries", "Subtrochanteric – endangering the profunda femoris artery"],
    a: 2, why: "A femoral neck fracture endangers the circumflex arteries, which supply the majority of perfusion to the femoral head — hence the risk of avascular necrosis . See osteonecrosis of the hip ." });

  // note: LETTER REF; FLAG: The options named right and left quadrants without saying which buttock, so A and D gave the same answer. 04 - Anatomy of the Gluteal Region & Thigh (Week 9) teaches the superolateral (upper outer) quadrant to avoid the sciatic nerve, so the options now say outer and inner and only A matches the lecture. Reader report #413.
  Q2.sba({ id: "m9-hip-joint-06", lec: L, ref: "#pelvis", src: ["workbook-msk-Q23"],
    q: "You are tasked with giving an antibiotic shot to a patient. Where in the gluteal region would you make this injection, and what structure are you trying to avoid with this location?",
    options: ["Upper outer (superolateral) quadrant – to avoid the sciatic nerve", "Lower outer quadrant - to avoid the piriformis", "Lower inner quadrant – to avoid the femoral artery and vein", "Upper inner (superomedial) quadrant – to avoid the sciatic nerve"],
    a: 0, why: "The workbook's answer is “Upper outer (superolateral) quadrant – to avoid the…”, to avoid the sciatic nerve . 04 - Anatomy of the Gluteal Region & Thigh (Week 9): intramuscular injections go in the superolateral (upper outer) quadrant, away from the sciatic nerve, which leaves the pelvis below piriformis and runs down through the lower inner part of the buttock. Place the index finger on the ASIS, spread the fingers back along the iliac crest, and inject between the index and middle fingers. The upper inner quadrant (“Upper inner (superomedial) quadrant – to avoid the s…”: lies closer to the nerve's path, and the lecture lists intragluteal injection as a cause of sciatic nerve injury." });

  // note: LETTER REF
  Q2.sba({ id: "m9-hip-joint-07", lec: L, ref: "#pelvis", src: ["workbook-msk-Q28"],
    q: "Where would you most commonly find a femoral hernia among the contents of the femoral canal (structures listed are lateral to medial)?",
    options: ["Lymph nodes, hernia, vein, artery, nerve", "Nerve, artery, vein, hernia, lymph nodes", "Nerve, hernia, artery, vein, empty space, lymph nodes", "Lymph nodes, hernia, artery, vein, empty space"],
    a: 1, why: "Lateral to medial: Nerve, Artery, Vein, Empty space, Lymph nodes — the acronym NAVEL. The hernia occupies the easiest route available, which is the Empty space — so “Nerve, artery, vein, hernia, lymph nodes” is right because it places the hernia exactly where the \"E\" of NAVEL sits." });

  // note: LETTER REF
  Q2.sba({ id: "m9-hip-joint-08", lec: L, ref: "#pelvis", src: ["workbook-msk-Q29"],
    q: "A patient has pain during walking in their weight bearing leg. The pain is localized to the anterior groin region, as the leg goes into extension. You place the patient in a supine position and examine their muscular function and range of motion. Your findings are relatively normal except pain on hip flexion and passive hip extension near the end range of motion. Which of the following statements are true?",
    options: ["The most likely muscle group involved are the hamstrings", "This is referred to as a Trendelenburg gait and is a result of gluteus medius injury/weakness", "This is likely referred pain from sciatic nerve impingement", "This could be a result of muscle, tendon sheath, or bursitis pain associated with the iliopsoas muscle"],
    a: 3, why: "The iliopsoas and its associated structures are the likely cause, because both active recruitment (hip flexion) and passive stretching (hip extension) of the psoas reproduce the pain — that pattern is the diagnosis. “The most likely muscle group involved are the hamstr…” and “This is likely referred pain from sciatic nerve impi…” are wrong on location: that pain would be in the posterior buttock and down the thigh, not the anterior groin. “This is referred to as a Trendelenburg gait and is a…” is wrong on gait: a Trendelenburg pattern with pelvic instability is not what the case describes." });

  Q2.sba({ id: "m9-hip-joint-09", lec: L, ref: "#pelvis", src: ["workbook-msk-Q30"],
    q: "Which muscle group and innervation is not correctly matched:",
    options: ["Quadriceps muscles supplied by the femoral nerve", "Adductor longus, brevis and magnus supplied by the obturator nerve, except the hamstring portion of magnus which is the tibial portion of the sciatic nerve", "Gluteus maximus supplied by the superior gluteal nerve and the gluteus medius and minimus supplied by the inferior gluteal nerve", "Semitendinosus, semimembranosus and the long head of the biceps femoris supplied by the tibial division of the sciatic and the short head of the biceps femoris supplied by the fibular division of the sciatic"],
    a: 2, why: "It has the two gluteal nerves swapped. Gluteus maximus is supplied by the inferior gluteal nerve; gluteus medius and minimus by the superior gluteal nerve. How to remember it: picture the muscles in anatomical position — medius and minimus are the more superior muscles, and conveniently they take the superior gluteal nerve. See femoral nerve , obturator nerve , sciatic nerve ." });

  Q2.sba({ id: "m9-hip-joint-10", lec: L, ref: "#pelvis", src: ["workbook-msk-Q31"],
    q: "A patient comes to you with persistent left hip pain that localizes to the side of the hip. They complain a lot of pain that has disturbed their sleep because they can no longer sleep on their left side. You perform a neurological examination and find no neurological findings. The patient is also found to be otherwise healthy without fever, weight loss or night sweats. What option is not suggested in the management of this patient?",
    options: ["Educate the patient about their condition", "MRI", "Physiotherapy and activity modifications", "Oral analgesics: NSAIDs, acetaminophen"],
    a: 1, why: "The patient has no red flags — note carefully that the sleep disturbance is caused by a change in position , not by night pain as such, and this presents as a likely trochanteric bursitis . With no red flags, appropriate management is patient education about how to help themselves, physiotherapy, and analgesics to allow participation in therapy. MRI is not indicated." });

})();

/* 9.4 Anatomy of the Gluteal Region & Thigh · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-gluteal-region-and-thigh";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q125, new-msk-Q202, new-msk-Q203, new-msk-Q285
  Q2.sba({ id: "m9-gluteal-region-and-thigh-01", lec: L, ref: "#foramina", src: ["hippo-msk-Q23"],
    q: "A patient is to undergo coronary bypass surgery and needs a graft from another blood vessel from another site in the body to complete the procedure. You select to the Great Saphenous Vein to be the graft. What nerve are you likely to damage when you go to harvest this graft and what would the sensory neurological deficits be?",
    options: ["Saphenous nerve: loss of sensation along the medial thigh", "Saphenous nerve: loss of sensation over medial knee, leg, and foot", "Obturator nerve: loss of sensation over medial thigh", "Obturator nerve: loss of sensation over medial knee, leg, and foot"],
    a: 1, why: "Saphenous nerve runs in close proximity to great saphenous vein and supplies the anteromedial aspect of the knee, leg, and foot. Obturator nerve runs deep in the medial compartment of the thigh and is unlikely to be damaged during this procedure, as the great saphenous vein is a superficial vein." });

  Q2.sba({ id: "m9-gluteal-region-and-thigh-02", lec: L, ref: "#foramina", src: ["hippo-msk-Q31"],
    q: "One day while bull riding at the Ram Ranch™cowboy and second year med student, Adam Levschuk, suffered a horn injury to his femoral triangle from the medial side. In what order would the structures be in danger from the bull’s horn?",
    options: ["Lymphatics, Nerve, Artery, Vein", "Lymphatics, Vein, Artery, Nerve", "Vein, Artery, Nerve, Lymphatics", "Nerve, Artery, Vein, Lymphatics"],
    a: 1, why: "NAVEL is the mnemonic from Lateral to medial. So from MEDIAL to Lateral it would be LEVAN" });

  // note: WHY SHORT/EMPTY
  Q2.sba({ id: "m9-gluteal-region-and-thigh-03", lec: L, ref: "#foramina", src: ["module-msk-Q88"],
    q: "A 72-year-old woman presents to the clinic two weeks after undergoing surgery for a total hip replacement. She is complaining of a ‘limp’ while walking. You ask her to walk for you. While walking you notice that her right hip drops every time her right leg leaves the ground for the swing phase.\nWhich muscle is weak?",
    options: ["Left Gluteus Maximus", "Left Gluteus Medius", "Right Gluteus Maximus", "Right Gluteus Medius"],
    a: 1, why: "This is a Trendelenburg gait: the pelvis is held level by the STANCE leg's hip abductors. Her right hip drops while the right leg swings, when she is standing on the left — so the weak muscle is the left gluteus medius, likely from superior gluteal nerve injury during her hip surgery." });

  // note: WHY SHORT/EMPTY
  Q2.sata({ id: "m9-gluteal-region-and-thigh-04", lec: L, ref: "#foramina", src: ["module-msk-Q91"],
    q: "A 26 year old hurdler was practicing for an upcoming meet. As he was jumping a hurdle he feels a pop in the back of the thigh of his lead leg and he is unable to continue due to pain. He goes home to rest thinking it is a common hamstring strain. Three days later he presents to the clinic with extensive bleeding over the posterior thigh. An x-ray shows an avulsion fracture at the origin of his pain. Which of the following muscles are responsible for this avulsion fracture? (select all that apply)",
    options: ["Biceps Femoris", "Gluteus Maximus", "Gluteus Medius", "Gluteus Minimus", "Semimembranosus", "Semitendinosus"],
    a: [0, 4, 5], why: "The hamstrings — long head of biceps femoris, semimembranosus and semitendinosus — share a common origin on the ischial tuberosity, the fragment avulsed by forceful hip flexion with the knee extended, exactly a hurdler's lead leg. The gluteal muscles insert on the gluteal tuberosity, iliotibial tract and greater trochanter, so they cannot avulse this fragment." });

  // note: WHY SHORT/EMPTY
  Q2.sba({ id: "m9-gluteal-region-and-thigh-05", lec: L, ref: "#foramina", src: ["module-msk-Q92"],
    q: "An 85 year old presents at the clinic with a 6-week history of swelling of his right leg with no pain. Upon examination, he did have a palpable pulsatile mass in the upper right popliteal fossa of his right thigh. Which of the following is at the top of your differential diagnosis?",
    options: ["Popliteal Aneurysm", "Popliteal Cyst (Baker's Cyst)", "Synovial Sarcoma", "Varices of the Popliteal Vein"],
    a: 0, why: "A pulsatile mass in the popliteal fossa is a popliteal artery aneurysm until proven otherwise — the commonest peripheral aneurysm, typically in older men and often bilateral. A Baker's cyst, venous varices and a synovial sarcoma can all swell the fossa, but none of them pulsates." });

  // note: WHY SHORT/EMPTY
  Q2.sba({ id: "m9-gluteal-region-and-thigh-06", lec: L, ref: "#foramina", src: ["module-msk-Q96"],
    q: "A 52 year old woman presents to her family physician complaining of a bulge in her groin area. She notes that the bulge gets bigger when she does crunches during her exercise class. Upon physical exam you note that the bulge is inferior to her inguinal ligament. Which of the following is at the top of your differential?",
    options: ["Direct Inguinal Hernia", "Femoral Hernia", "Indirect Inguinal Hernia", "Incisional Hernia"],
    a: 1, why: "A groin bulge below the inguinal ligament, in the femoral canal, is a femoral hernia — commonest in middle-aged and older women and the most prone to strangulation through the narrow femoral ring. Inguinal hernias, direct or indirect, bulge above the inguinal ligament." });

})();

/* 9.5 Clinical Approach to Hip Pain · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-hip-pain";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q118, new-msk-Q119, new-msk-Q132, new-msk-Q133, new-msk-Q151, new-msk-Q194, new-msk-Q195, new-msk-Q221
  Q2.sba({ id: "m9-hip-pain-01", lec: L, ref: "#where", src: ["hippo-msk-Q25"],
    q: "Which of the following is NOT a feature of hip osteoarthritis?",
    options: ["Presence of osteophytes and narrowing of joint space on xray is required for diagnosis", "Pain is worse with prolonged activity", "When asked to identify the pain, patient may grip the affected hip just above the greater trochanter between the thumb and index finger, in what is known as a positive “C” sign", "Most commonly presents in adults over 50 and classically affects more females than males"],
    a: 0, why: "These changes may be present on Xray and may be used to support the diagnosis of hip OA, however, it is possible to make this diagnosis on the basis of clinical presentation alone. Thus they are not required for diagnosis. All the other statements are true." });

  // flag: The notes' answer labels this answer "a)", but the text it gives is option c) in the question. The key here follows the text, not the letter.
  Q2.sba({ id: "m9-hip-pain-02", lec: L, ref: "#where", src: ["new-msk-Q15"],
    q: "A 65 year-old male presents to your clinic with a 2-year history of intermittent hip pain which localizes to the groin. He has not tried any specific therapy to date. After taking a careful history and doing a thorough physical examination, you determine the most likely diagnosis is osteoarthritis of the hip. The patient asks if he should have an MRI to confirm the diagnosis. What should you tell him?",
    options: ["Of course! MRI is the best test for arthritis!", "Well… we should do an x-ray and CT scan instead, because they’re better at looking at bones!", "Let’s start with an x-ray, it’s great at looking at bones and will help confirm my diagnosis!", "Instead of an MRI, we should get an US! It’s faster to get so you won’t have to wait as long!"],
    a: 2, why: "\"Let's start with an x-ray, it's great at looking at bones and will help confirm my diagnosis!\" MRI is not required to confirm the diagnosis of arthritis; it comes with a lengthy waitlist and adds no benefit in confirming the diagnosis. X-ray and CT are better at looking at bones, but CT carries much more radiation, and arthritis can be confidently confirmed on X-ray. Ultrasound is a poor modality for assessing arthritis, especially in a deep joint like the hip." });

  // flag: The source offers two choices, so this is banked with A and B only; the key's position is fixed by the source.
  Q2.sba({ id: "m9-hip-pain-03", lec: L, ref: "#where", src: ["new-msk-Q16"],
    q: "You are seeing a 71 year-old female with lateral hip pain. You can’t seem to decide whether the history is more in keeping with GTPS or hip OA. The patient then tells you she has absolutely no difficulties getting her socks on in the morning when she’s sitting down. Which one seems more likely now?",
    options: ["GTPS", "Hip OA"],
    a: 0, why: "GTPS (greater trochanteric pain syndrome). Putting socks on in a seated position needs hip flexion and external rotation (basically the FABER test), so it is commonly uncomfortable with hip osteoarthritis. People with GTPS normally have a relatively pain-free hip range of motion, so socks are not a problem, unless they are standing: a single-leg stance needs the hip abductors (gluteus medius and minimus) to stay upright, those usually have some tendinopathy in GTPS, and using them hurts." });

  // flag: Built from the Schulich Reviews high-yield slide on greater trochanteric pain syndrome; checked against the upper-year note 05 - Clinical Approach to Hip Pain.
  Q2.sba({ id: "m9-hip-pain-04", lec: L, ref: "#where", src: ["reviews-msk-Q23"],
    q: "A 58-year-old postmenopausal woman has lateral hip pain that is worst lying on that side at night. She can put her socks on without difficulty. She is tender over the greater trochanter and Ober test is positive. What is the most likely diagnosis?",
    options: ["Hip osteoarthritis", "Tear of the acetabular labrum from FAI", "Greater trochanteric pain syndrome", "Piriformis syndrome", "Meralgia paresthetica"],
    a: 2, why: "GT pain syndrome (gluteus medius/minimus tendinopathy ± bursitis): lateral hip pain, can't lie on that side, tender greater trochanter, positive Ober test, a clinical diagnosis. Asking about socks helps: trouble putting socks on points to hip arthritis, which gives anterior/groin pain and lost internal rotation." });

})();

/* 9.6 Clinical Approach to the Knee, Part 1 · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-knee-1";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q145, new-msk-Q196, new-msk-Q197, new-msk-Q198, new-msk-Q204, new-msk-Q205
  Q2.sba({ id: "m9-knee-1-01", lec: L, ref: "#bones", src: ["hippo-msk-Q41"],
    q: "You are in the emergency room assessing Rachel Green, a 31 year old female. Rachel was driving her friend’s Porsche at high speed on the 401 when the car in front of her braked suddenly. Rachel collided into the car in front of her. On your exam, you notice Rachel has some mild knee pain, minimal swelling of her right knee and decreased range of motion. Given the mechanism of injury, what knee ligament did Rachel most likely injure?",
    options: ["Medial collateral ligament", "Lateral collateral ligament", "Anterior cruciate ligament", "Posterior cruciate ligament"],
    a: 3, why: "This is a classic dashboard injury causing the tibia to move posteriorly relative to the femur when the knee is flexed. Patients typically present with poorly defined pain and minimal swelling." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m9-knee-1-02", lec: L, ref: "#bones", src: ["module-msk-Q100"],
    q: "During a late season rugby game a fly half receives the ball. She quickly decides to pass the ball on to her outside centre. She plants her lead right leg and rotates to her torso to the left to pass the ball to her outside centre behind her. As she does this an opposing player tackles the lateral side of her lead leg.\nShe has excess laxity when testing her medial collateral ligament and now you are concerned about her anterior cruciate ligament. To test the integrity of the ligament you see if it can perform its function. If there is excess laxity when compared to the other side when performing its function you confirm it has been damaged. To test this ligament which of the following movements would you perform?",
    options: ["Draw her tibia anteriorly under her femur", "Draw her tibia laterally opening the medial side of her knee", "Draw her tibia medially opening the lateral side of her knee", "Push her tibia posteriorly under her femur"],
    a: 0, why: "The anterior cruciate ligament stops the tibia sliding forward on the femur, so its function is tested by drawing the tibia anteriorly — the anterior drawer and Lachman tests. Pushing the tibia posteriorly tests the posterior cruciate ligament, and sideways stresses that open the medial or lateral joint line test the collateral ligaments." });

  Q2.sba({ id: "m9-knee-1-03", lec: L, ref: "#bones", src: ["module-msk-Q101"],
    q: "You are the team physician covering the women’s basketball game. One of the athletes attempts a jump shot, but as she comes down an opponent lands on the outside of her knee, forcing the lower leg away from her body. She develops immediate onset medial knee pain with minimal swelling. What is the most likely injured ligament?",
    options: ["ACL", "MCL", "PCL", "LCL"],
    a: 1, why: "MCL – the valgus force stretches the medial collateral ligament causing a strain. ACL can be affected in the unhappy triad (ACL, medial meniscus and MCL) however those typically produce significant swelling and higher intensity mechanism of injury. PCL is more often injured in hyperextension or dashboard injuries. LCL is more commonly injured in varus force injuries." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m9-knee-1-04", lec: L, ref: "#bones", src: ["module-msk-Q99"],
    q: "During a late season rugby game a fly half receives the ball. She quickly decides to pass the ball on to her outside centre. She plants her lead right leg and rotates to her torso to the left to pass the ball to her outside centre behind her. As she does this an opposing player tackles the lateral side of her lead leg. You are the team physician on the sidelines for this game, from the described mechanism of injury which of the following ligaments are you most concerned about?",
    options: ["Anterior Cruciate Ligament", "Lateral (Fibular) Collateral Ligament", "Lateral Meniscus", "Medial (Tibial) Collateral Ligament", "Medial Meniscus", "Posterior Cruciate Ligament"],
    a: 3, why: "A blow to the lateral side of a planted leg drives the knee into valgus, which strains the medial collateral ligament first — confirmed by her medial laxity. Severe valgus with rotation can add the anterior cruciate ligament and medial meniscus (the unhappy triad), but the first structure at risk from this mechanism is the medial collateral ligament." });

  // note: LETTER REF
  Q2.sba({ id: "m9-knee-1-05", lec: L, ref: "#bones", src: ["new-msk-Q17"],
    q: "A 27 year old male football athlete pivots with his left knee as he changes direction to the right. He feels his knee \"move\" as it gives way. The athlete collapses to the ground and is unable to weight bear due to significant pain and swelling.\nWhich of the following is the most likely diagnosis?",
    options: ["Medial collateral ligament sprain", "Anterior cruciate ligament tear", "Posterior cruciate ligament tear", "Lateral meniscal tear"],
    a: 1, why: "The lecture follows the case with its \"ACL Injury\" section. The mechanism is the one the lecture gives for a non-contact ACL tear (60-80%): cutting or pivoting while decelerating. The knee \"gives way\" (the lecture's \"instability\" or \"giving out\"), and the swelling is significant at once - the lecture's immediate swelling / hemarthrosis, and in the traumatic knee pain section (Part Two) an ACL tear sits among the injuries that swell within 6 hours. An MCL sprain (“Medial collateral ligament sprain”: comes from a valgus collision and swells minimally or not at all. A PCL tear (“Posterior cruciate ligament tear”: needs a blow to the front of the tibia with the knee flexed, or hyperextension, and gives minimal swelling. A meniscal tear (“Lateral meniscal tear”: comes from twisting on a planted foot but swells late or on and off, not immediately." });

  // note: LETTER REF
  Q2.sba({ id: "m9-knee-1-06", lec: L, ref: "#bones", src: ["new-msk-Q18"],
    q: "A 23 year old male ice hockey athlete falls awkwardly to the ice while his skate is caught up with another player. His knee rotates and he suffers immediate medial pain. There is no obvious initial swelling but develops a moderate amount of swelling later on that night.\nWhich of the following is the most likely diagnosis?",
    options: ["Anterior cruciate ligament tear", "Medial collateral ligament sprain", "Posterior cruciate ligament tear", "Medial meniscal tear"],
    a: 3, why: "The lecture follows the case with \"Meniscal Injuries\". The mechanism is the lecture's for a meniscal tear: rotation or twisting with the foot planted (here the skate is caught). The pain is at the medial joint line, and the swelling is delayed - the lecture's \"delayed or intermittent swelling/effusions\", and in the traumatic knee pain section (Part Two) meniscal injuries swell after 6 hours. The medial meniscus is the one that tears more often, because it is fixed to the tibial collateral ligament. An ACL tear (“Anterior cruciate ligament tear”: swells immediately (hemarthrosis). An MCL sprain (“Medial collateral ligament sprain”: also gives medial pain, but it is caused by a valgus collision and swells minimally or not at all. A PCL tear (“Posterior cruciate ligament tear”: needs a blow to the front of the flexed tibia, or hyperextension." });

  // flag: Built from the Schulich Reviews high-yield slide on ACL injury examination; checked against the upper-year note 06.2 - Clinical Approach to the Knee - PART 1.
  Q2.sba({ id: "m9-knee-1-07", lec: L, ref: "#bones", src: ["reviews-msk-Q24"],
    q: "A 19-year-old soccer player plants her foot and pivots, feels a pop, and her knee swells markedly within a few hours. Which examination manoeuvre is most accurate for the likely injury?",
    options: ["McMurray test", "Posterior drawer test", "Valgus stress test", "Lachman test", "Thessaly test"],
    a: 3, why: "Non-contact pivoting during deceleration with a pop and rapid hemarthrosis is classic for an ACL tear (a vessel runs through the ligament). The Lachman test has the best sensitivity and specificity; anterior drawer is weaker and pivot shift is mostly done in the OR. X-ray rules out fracture; MRI if the exam is unclear." });

  // flag: Built from the Schulich Reviews high-yield slide on PCL injury; checked against the upper-year note 06.2 - Clinical Approach to the Knee - PART 1.
  Q2.sba({ id: "m9-knee-1-08", lec: L, ref: "#bones", src: ["reviews-msk-Q25"],
    q: "A 30-year-old driver hits his flexed knee on the dashboard in a collision. He has poorly defined knee pain and minimal swelling. With both knees flexed, the affected tibia sags posteriorly. Which structure is most likely injured?",
    options: ["Anterior cruciate ligament", "Medial collateral ligament", "Medial meniscus", "Lateral collateral ligament complex", "Posterior cruciate ligament"],
    a: 4, why: "PCL injury follows a direct blow to the anterior tibia with the knee flexed (dashboard injury) or hyperextension. Pain is ill-defined with minimal swelling; posterior drawer, sag sign and reverse Lachman are positive. It usually involves other posterolateral structures; PT and bracing, with surgery for rotary instability or PLC injuries." });

  // flag: Built from the Schulich Reviews high-yield slide on meniscal tear; checked against the upper-year note 06.2 - Clinical Approach to the Knee - PART 1.
  Q2.sba({ id: "m9-knee-1-09", lec: L, ref: "#bones", src: ["reviews-msk-Q26"],
    q: "A 42-year-old man twisted his knee with his foot planted. The knee swelled the next day, and it now catches and locks. There is medial joint line tenderness and a positive Thessaly test. What is the most likely diagnosis?",
    options: ["Meniscal tear", "ACL rupture", "MCL sprain", "Patellofemoral pain syndrome", "IT band friction syndrome"],
    a: 0, why: "Meniscal injury: rotation/twisting with the foot planted, joint line pain, delayed or intermittent swelling, and mechanical symptoms (locking, catching); McMurray and Thessaly tests. ACL tears swell within hours. Conservative management first for small or degenerative tears; MRI if that fails or a large tear is suspected." });

  // flag: Built from the Schulich Reviews high-yield slide on unhappy triad; checked against the upper-year note 06.2 - Clinical Approach to the Knee - PART 1.
  Q2.sba({ id: "m9-knee-1-10", lec: L, ref: "#bones", src: ["reviews-msk-Q27"],
    q: "A football player takes a hit to the outside of his flexed, externally rotated knee (a valgus force). Which combination of structures makes up the \"unhappy triad\"?",
    options: ["LCL, lateral meniscus and PCL", "MCL, medial meniscus and ACL", "MCL, lateral meniscus and PCL", "ACL, PCL and patellar tendon", "LCL, medial meniscus and ACL"],
    a: 1, why: "The unhappy triad follows a valgus force on a flexed, externally rotated knee: the MCL tears, the medial meniscus (attached to the MCL) tears, and the ACL tears." });

  Q2.sba({ id: "m9-knee-1-11", lec: L, ref: "#bones", src: ["workbook-msk-Q25"],
    q: "Identify the ligament that is incorrectly matched to its function in stabilizing the knee.",
    options: ["Medial collateral ligament – resist valgus force on the knee", "Fibular collateral ligament – resist varus forces on the knee", "Anterior cruciate ligament – resist posterior translation of the femur on the tibial plateau", "Posterior cruciate ligament – resist anterior translation of the tibia relative to the femur"],
    a: 3, why: "The PCL does not resist anterior translation of the tibia relative to the femur — that is the ACL's job. Reason it from the exam manoeuvre: think of the posterior sag sign or the translation of the tibia during the posterior drawer test (which tests for PCL rupture), and you can see the PCL resists POSTERIOR translation of the tibia relative to the femur. See anterior cruciate ligament ." });

  Q2.sba({ id: "m9-knee-1-12", lec: L, ref: "#bones", src: ["workbook-msk-Q26"],
    q: "A rugby player plants his foot forward before being wrapped up and tackled from the right. The result is a valgus force on the knee in a flexed position with some external rotation of the lower leg. What structures are commonly injured in this type of trauma?",
    options: ["The fibular collateral ligament and the lateral meniscus", "The quadriceps tendon and the IT band", "The anterior cruciate ligament, medial meniscus and the Medial collateral ligament", "The medial meniscus, posterior cruciate ligament, the hamstrings muscles"],
    a: 2, why: "This is the Unhappy Triad: ACL + medial meniscus + MCL. Trace the mechanism: The valgus force overcomes the MCL → MCL injury Because the MCL attaches to the medial meniscus, an MCL tear of this nature drags a medial meniscal tear with it The ACL is injured by the combination of external rotation of the tibia while the knee is semi-flexed The key's own comment: \"This is guaranteed to be on your test.\"" });

  // note: LETTER REF
  Q2.sba({ id: "m9-knee-1-13", lec: L, ref: "#bones", src: ["workbook-msk-Q27"],
    q: "Which of the following regarding meniscal injury is true?",
    options: ["Lateral meniscal tears should be suspected with injury of the fibular collateral ligament because it is fused to the lateral meniscus", "Tears of the more central meniscus are faster to heal because they receive blood supply from the geniculate vessels", "The peripheral portion of the meniscus receives better blood supply from the capsular vessels than the central portion", "The lateral meniscus is often involved in what is referred to as the unhappy triad"],
    a: 2, why: "The peripheral meniscus is better supplied by the capsular vessels — which is why peripheral tears heal the quickest. “Tears of the more central meniscus are faster to hea…” is backwards: central tears are nourished only by synovial fluid and are relatively slow to heal. “The lateral meniscus is often involved in what is re…” is the wrong meniscus: it is the medial meniscus that features in the unhappy triad (Q26). “Lateral meniscal tears should be suspected with inju…” is the wrong pair: the fibular collateral ligament and lateral meniscus are not connected — it is the medial pair (MCL and medial meniscus) that are fused. See meniscus tear ." });

  Q2.sba({ id: "m9-knee-1-14", lec: L, ref: "#bones", src: ["workbook-msk-Q34"],
    q: "A 25-year-old patient comes to your office complaining of pain on the lateral side of the knee. There is no history of trauma. He experiences it most during workouts such as squatting and lunges and when climbing the stairs to his apartment. On examination you find he has normal flexion and extension with no neurological findings. On palpation you find tenderness over the lateral side of the knee and fibular head. The knee is stable during the anterior/posterior drawer test as well as during varus and valgus stress. What is the most likely diagnosis?",
    options: ["Prepatellar bursitis", "Patellofemoral syndrome", "Lateral meniscal tear", "MCL injury", "Iliotibial band inflammation"],
    a: 4, why: "Iliotibial band inflammation — a young active patient with characteristic pain over the IT band insertion during loading such as squatting and stair climbing. “Prepatellar bursitis” — no anterior knee swelling or pain reported “Patellofemoral syndrome” — no signs of patellar pathology, and the pain is not anterior (see patellofemoral pain syndrome ) “Lateral meniscal tear” and “MCL injury” — no history of trauma, which you would expect for these injuries in a young person, and no instability (MCL) or catching/locking (meniscal)" });

})();

/* 9.7 Anatomy of the Leg · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-leg";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q287
  // note: LETTER REF; FLAG: The source keyed A, B, D, E; the bank now scores C.
  // The stem asks which option is not recommended, but the bank keyed the four recommended measures as select-all. 08 - Anatomy of the Leg (Week 9) teaches varicose veins and laser therapy, and venous return by the musculovenous pump; a hot soak dilates the veins further, so C is the one answer. Re-filed to Week 9 with that lecture. Reader report #399.
  Q2.sba({ id: "m9-leg-01", lec: L, ref: "#osteology", src: ["hippo-msk-Q43"],
    q: "You are a family medicine resident seeing Kavi, 58 years old, who complains to you about pain in their legs. They have aching pain in both legs that sometimes feels itchy. Kavi works in customer service and finds the pain to be worse after a long shift standing. On physical exam, you see dilated, tortuous veins on both legs. Which of the following is not recommended for Kavi?",
    options: ["Daily exercise", "Compression stockings", "Daily hot water soak", "Laser therapy", "Daily elevation of the legs"],
    a: 2, why: "Kavi has varicose veins. 08 - Anatomy of the Leg (Week 9): the great saphenous vein and its tributaries dilate until the valve cusps no longer close, so blood pools in the superficial veins of the posteromedial leg. The measures that help venous return are recommended: daily exercise (“Daily exercise”: works the musculovenous pump, compression stockings (“Compression stockings”: and leg elevation (“Daily elevation of the legs”: help blood back toward the heart, and laser therapy (“Laser therapy”: is the lecture's treatment, where heat damages the vein and scar tissue closes it. A daily hot water soak (“Daily hot water soak”: dilates the veins further and worsens the pooling, so it is the one not recommended." });

  Q2.sba({ id: "m9-leg-02", lec: L, ref: "#osteology",
    q: "After a fibular neck fracture from a hockey slash, Mateo, 20, cannot lift his foot, which slaps when he walks, and the top of his foot is numb. Which nerve is injured?",
    options: ["Common fibular nerve", "Tibial nerve", "Sural nerve", "Saphenous nerve", "Femoral nerve"],
    a: 0, why: "The common fibular nerve winds around the fibular neck just under the skin — the leg's most exposed nerve. Injury knocks out both its branches: deep fibular (dorsiflexion → foot drop, first web space sensation) and superficial fibular (eversion, dorsum of the foot). The tibial nerve serves plantarflexion and the sole." });

  Q2.sba({ id: "m9-leg-03", lec: L, ref: "#osteology",
    q: "Dani, 17, rolls her ankle into inversion at volleyball and has pain at the lateral mid-foot. The x-ray shows a small fragment pulled off the tuberosity of the fifth metatarsal. Which muscle avulsed it?",
    options: ["Fibularis brevis", "Fibularis longus", "Extensor digitorum longus", "Tibialis anterior", "Abductor digiti minimi"],
    a: 0, why: "Fibularis brevis inserts on the tuberosity of the fifth metatarsal. A sudden forced inversion makes it contract hard against the motion, and in adolescents the tendon can win, pulling its insertion off. Fibularis longus dives under the foot to the first metatarsal and medial cuneiform instead." });

  Q2.sba({ id: "m9-leg-04", lec: L, ref: "#osteology",
    q: "A physiotherapist wants to isolate Ravi's soleus from his gastrocnemius after an Achilles repair. Which exercise does it?",
    options: ["Calf raises with the knee bent (seated)", "Calf raises with the knee straight (standing)", "Resisted dorsiflexion", "Resisted eversion", "Straight-leg raises"],
    a: 0, why: "Gastrocnemius crosses the knee, so it can only plantarflex powerfully when the knee is straight; bending the knee slackens it. Seated, bent-knee calf raises therefore leave the work to soleus, the endurance plantarflexor, which crosses only the ankle. A standing calf raise is the gastrocnemius version." });

  Q2.sba({ id: "m9-leg-05", lec: L, ref: "#osteology",
    q: "Behind the medial malleolus, a surgeon opening the tarsal tunnel finds several structures. From front to back, which comes first?",
    options: ["Tibialis posterior tendon", "Tibial nerve", "Posterior tibial artery", "Flexor hallucis longus tendon", "Flexor digitorum longus tendon"],
    a: 0, why: "The tarsal tunnel order is 'Tom, Dick, And Not Harry': Tibialis posterior first, then flexor Digitorum longus, posterior tibial Artery (with veins), tibial Nerve, and flexor Hallucis longus most posterior. Tibialis posterior hugs the malleolus, which is why its tendon dislocates there and why the pulse and nerve sit further back." });
})();

/* 9.8 Clinical Approach to the Knee, Part 2 · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-knee-2";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q121, new-msk-Q122, new-msk-Q199, new-msk-Q200, new-msk-Q223
  Q2.sata({ id: "m9-knee-2-01", lec: L, ref: "#patella", src: ["hippo-msk-Q42"],
    q: "Tobiloba is a 19 year old woman coming to see you in the family medicine clinic with gradually worsening bilateral anterior knee pain. She describes the pain as deep and aching. She first noticed the pain when she increased her hurdles training volume, and initially the pain was brought on by exercise. However, the pain is now brought on when she climbs stairs and stands up after prolonged periods of sitting. Based on the most likely diagnosis, what would you offer Tobiloba? Choose all that are correct.",
    options: ["Physiotherapy", "Knee arthroscopy", "Activity modifications", "Bracing", "Taping"],
    a: [0, 2, 3, 4], why: "Given the presentation and the demographics of this case, Tobiloba most likely has patellofemoral pain syndrome (PFPS). Because PFPS is related to increased Q angle, physiotherapy may focus on quadriceps strengthening (especially vastus medialis) to prevent lateral translation of the patella during knee flexion. Knee surgery is not indicated. Activity modifications are indicated, and bracing and taping may also help prevent lateral patellar translation." });

  Q2.sata({ id: "m9-knee-2-02", lec: L, ref: "#patella", src: ["module-msk-Q107"],
    q: "You are working in your local Emergency Department. The next patient is 23-year-old male soccer player with a LEFT KNEE injury. While pivoting to avoid a defender, he felt a ‘pop’ as his knee gave way. His coach helped him off the field and he did not return to play. He reported swelling but is unsure when it started, and he has been unable to weight bear on his left leg. He is otherwise healthy with no medications or allergies. Please select all potential diagnoses this patient could have:",
    options: ["Acute meniscal tear", "Anterior cruciate ligament (ACL) injury", "Crystal arthropathy", "Inflammatory arthropathy", "Knee (tibiofemoral) dislocation with multi-ligament injury", "Lateral collateral ligament (LCL) sprain", "Medial collateral ligament (MCL) sprain", "Femoral shaft fracture", "Osteoarthritis", "Patellar dislocation", "Patellar tendon rupture", "Posterior cruciate ligament (PCL) tear", "Tibial plateau fracture"],
    a: [0, 1, 4, 9, 11, 12], why: "L, and M. Acute meniscal tear Acute meniscal tears typically occur during twisting injuries (i.e. a flexed knee is rotated with the corresponding foot planted). Chronic degenerative tears occur in older patients with minimal twisting or stress. Anterior cruciate ligament (ACL) injury The ACL is the most commonly injured ligament of the knee. Approximately 70% of injuries occur with a noncontact mechanism (e.g. sudden deceleration, change in direction, or pivoting/landing with rotation and valgus collapse of the knee). Contact-related ACL injuries usually occur from a direct blow causing hyperextension or valgus deformation of the knee. Crystal arthropathy Crystal arthropathy is the accumulation of tiny crystals in one or more joints. The knee is most commonly involved in pseudogout (calcium pyrophosphate dihydrate crystal deposition). Gout (monosodium urate crystal deposition) can also occur in the knee. Attacks are characterized by severe pain, redness, swelling and disability. Inflammatory arthropathy Inflammatory arthropathy refers to an influx of inflammatory cells into the synovial membrane or fluid. This causes pain, swelling, reduced mobility and functional impairment in one or more joints. This is usually associated with another systemic condition (e.g. rheumatoid arthritis, spondyloarthropathy, psoriasis, inflammatory bowel disease, preceding extraarticular infection, etc.) Knee (tibiofemoral) dislocation with multi-ligament injury Knee dislocations are infrequent but potentially limb-threatening. They are caused by high energy trauma (e.g. motor vehicle collision) and are associated with multiple knee ligament injuries. This is a surgical emergency that requires immediate reduction followed by careful neurovascular assessment. These can be missed if the knee spontaneously reduces, as x-rays may appear normal. Lateral collateral ligament (LCL) sprain Isolated injuries of the LCL are among the least common of knee injuries. They occur when the joint is struck from the inside (varus stress). More commonly, LCL injuries occur in combination with posterolateral corner and multi-ligament injuries. Medial collateral ligament (MCL) sprain The MCL is commonly injured in contact and collision sports, or those that require twisting and torque of the lower extremity. They occur via direct valgus stress from a blow to the lateral aspect, or via indirect stress through abduction or rotation of the lower leg (e.g. shoe catches on playing surface). Femoral shaft fracture Fractures of the femoral shaft in young adults result from high energy forces (e.g. motor vehicle collision). They can cause extensive hemorrhage and shock may develop. There is a well-documented correlation between femur fractures and soft tissue injuries of the ipsilateral knee (partial of complete anterior or posterior cruciate ligament tears or meniscal injuries in 20-50% of cases). Osteoarthritis Osteoarthritis is common in the middle-aged or older person. It is typically characterized by joint pain, stiffness and reduced mobility. It starts with a predictable, sharp pain that eventually limits high-impact activities. As the disease progresses, pain becomes more constant with episodic stiffness or swelling that affects daily activities. Patellar dislocation Lateral patellar dislocations are most common, although medial or superior are described. They occur when the foot is planted, and a rotatory force is applied to the flexed knee in valgus (e.g. twirling in dance or swing a baseball bat). Direct trauma to the medial knee may also result in lateral patellar dislocation. Patellar tendon rupture Patellar tendon ruptures occur after sudden, strong contraction of the quadriceps muscles (e.g. landing from a high jump, changing direction at high speed). Conditions that weaken collagen put the tendon at risk, such as systemic illness (e.g. lupus, rheumatoid, diabetes), local degenerative change (e.g. tendinopathy or prior injury), or iatrogenic (e.g. corticosteroid injection, fluroquinolones, etc.). Posterior cruciate ligament (PCL) tear Most PCL injuries occur in association with multi-ligament injuries after high energy trauma. The typical mechanism is a posteriorly directed force applied to a flexed knee (e.g. the classic ‘dashboard injury’). In athletes, PCL injuries can occur from a fall onto a flexed knee while the foot is plantarflexed or a direct blow to the anterior knee. Tibial plateau fracture Closed tibial fractures are common long-bone fractures. They can occur from significant direct trauma (e.g. motor vehicle collisions), knee hyperextension (e.g. collision during contact sport causing hyperextension) and twisting motions in the elderly or osteoporotic individuals. Tibial fracture is the most common injury associated with acute compartment syndrome of an extremity." });

  Q2.sba({ id: "m9-knee-2-03", lec: L, ref: "#patella", src: ["new-msk-Q144"],
    q: "A 27 year-old man after a waterskiing accident: severe pain in the knee and lower leg with any movement, and tingling in the foot and lateral leg. Vitals are stable. The leg looks wrong: the knee is oddly shaped, swollen and extremely tender.\nWhat is the diagnosis?",
    options: ["Patellar dislocation", "Tibial plateau fracture", "Knee (tibiofemoral) dislocation", "Isolated ACL rupture"],
    a: 2, why: "Slide 6: \"You diagnose a knee dislocation. The patient has conscious sedation and a closed reduction . Remember, after you reduce a dislocation, you need to do a physical exam (can't pick things up when it's dislocated!).\" On the lateral film the tibia has left the femoral condyles altogether." });

  Q2.sba({ id: "m9-knee-2-04", lec: L, ref: "#patella", src: ["new-msk-Q146"],
    q: "After reduction, the same 27 year-old man's exam: MSK: anterior and posterior drawer signs positive; varus stress test significant laxity, no end feel; valgus stress test unremarkable. Neuro: ankle dorsiflexion, toe extension and ankle eversion 0/5; plantar flexion 5/5; ankle inversion 4/5; decreased sensation over the lateral leg and dorsum of the foot. Vascular: good popliteal and distal pulses.\nWhat are your diagnoses?",
    options: ["ACL and MCL tears, with a tibial nerve palsy", "ACL, PCL and LCL tears, with a common fibular (peroneal) nerve palsy", "PCL tear alone, with an L5 radiculopathy", "ACL and PCL tears, with a deep fibular nerve palsy sparing sensation"],
    a: 1, why: "Slide 11, \"Diagnoses\": ACL complete tear · PCL complete tear · lateral instability contributors: LCL complete tear, likely biceps femoris complete tear, likely full or partial IT band tear · common fibular (peroneal) nerve palsy. The positive anterior and posterior drawers are the two cruciates; laxity to varus is the lateral side; loss of dorsiflexion, toe extension and eversion with numbness of the lateral leg and dorsum of the foot is the common fibular nerve (deep and superficial branches together)." });

  Q2.sba({ id: "m9-knee-2-05", lec: L, ref: "#patella", src: ["new-msk-Q147"],
    q: "The same 27 year-old man with ACL, PCL and LCL tears and a common fibular nerve palsy after a reduced knee dislocation.\nWhat is the management?",
    options: ["Physiotherapy alone, as most multiligament injuries heal without surgery", "Nerve grafting now, with the ligaments left until the nerve recovers", "Above-knee amputation because of the nerve palsy", "Complete ligament reconstruction, 6 weeks of immobilization after surgery, and follow the nerve"],
    a: 3, why: "Slide 12, \"Management\": \"Complete ligament reconstructive surgery · Post surgical immobilization for 6 weeks · Follow that nerve!!\"" });

  // note: LETTER REF; FLAG: The notes read "A 18 year old female"; copied as written.
  Q2.sba({ id: "m9-knee-2-06", lec: L, ref: "#patella", src: ["new-msk-Q19"],
    q: "A 18 year old female presents with a three month history of worsening bilateral anterior knee pain. There was no injury but she recently started running. Her pain was initially only with exercise but now it is painful with prolonged sitting and stairs. There is no swelling and she describes the pain as a deep anterior aching pain.\nWhich of the following is the most likely diagnosis?",
    options: ["Patellofemoral pain syndrome", "Prepatellar bursitis", "Iliotibial band friction syndrome", "Popliteal (Baker's) cyst"],
    a: 0, why: "The notes follow the case with \"Patellofemoral Pain Syndrome (PFPS)\": anterior knee pain during or after repetitive loading of the extensor mechanism, commonest in females and adolescents, of gradual onset (biomechanical overload - here a new running habit), an aching pain worse after activity and with prolonged sitting, and no joint swelling. Prepatellar bursitis (“Prepatellar bursitis”: shows mild swelling and tenderness over the bursa, and she has no swelling. Iliotibial band friction syndrome (“Iliotibial band friction syndrome”: is an aching lateral knee during running. A popliteal cyst (“Popliteal (Baker's) cyst”: is a swelling behind the knee." });

})();
