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
