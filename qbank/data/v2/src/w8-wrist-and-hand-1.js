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
