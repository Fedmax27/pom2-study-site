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
