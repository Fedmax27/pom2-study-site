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
