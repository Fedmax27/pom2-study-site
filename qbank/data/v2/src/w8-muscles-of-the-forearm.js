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
