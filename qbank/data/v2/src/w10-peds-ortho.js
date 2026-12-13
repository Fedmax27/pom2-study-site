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
