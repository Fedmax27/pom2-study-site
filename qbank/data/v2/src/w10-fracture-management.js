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
