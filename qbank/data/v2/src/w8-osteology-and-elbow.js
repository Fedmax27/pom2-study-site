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
