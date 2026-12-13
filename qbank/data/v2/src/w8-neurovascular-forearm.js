/* 8.7 Clinical Approach to the Neurovascular Supply of the Distal Upper Extremity · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-neurovascular-forearm";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q107, new-msk-Q219, new-msk-Q284
  Q2.sba({ id: "m8-neurovascular-forearm-01", lec: L, ref: "#arteries", src: ["hippo-msk-Q10"],
    q: "A 35-year old patient presents to your office with right-sided back pain mainly. The pain radiates to the posterior thigh. It gets worse with extension and is relieved with flexion. The patient has no sensory symptoms or other red flags. What is the most likely diagnosis?",
    options: ["L5 radiculopathy", "Facteogenic pain in the lumbar spine", "Facetogenic pain the sacral spine", "Cauda equina syndrome", "None of the above"],
    a: 1, why: "This presentation (pain that is aggravated by extension and relieved with flexion) is consistent with facetogenic pain of the lumbar spine" });

  Q2.sba({ id: "m8-neurovascular-forearm-02", lec: L, ref: "#arteries", src: ["hippo-msk-Q28"],
    q: "You ordered bloodwork for a patient, the phlebotomist is preparing to draw blood from their arm. Which vein is the most likely spot for venous access?",
    options: ["Cephalic vein", "Median cubital vein", "Greater saphenous vein", "Dorsal venous network"],
    a: 1, why: "Median cubital vein is the most common venous access spot for phlebotomy" });

  // note: LETTER REF; FLAG: The source keyed B, C, G; the bank now scores B, C.
  // The question asks which actions he cannot perform. 03.1 - Anatomy of the Muscles of the Arm (Week 8) teaches biceps brachii, supplied by the musculocutaneous nerve, as a strong supinator, so a radial nerve palsy leaves supination weak but possible. He loses elbow extension (triceps) and wrist extension (06.1 - Anatomy of the Muscles of the Distal Upper Extremity), so the key is B and C. Reader report #443.
  Q2.sata({ id: "m8-neurovascular-forearm-03", lec: L, ref: "#arteries", src: ["module-msk-Q73"],
    q: "A 26 year old man presents for follow-up post-ACL reconstruction. During the appointment he mentions that his 'arm feels funny' after using crutches for six weeks. During the assessment of his arm, the physician suspects crutch compression of the nerve running through the axilla behind the brachial artery, down to the spiral groove. Which of the following actions could he not perform? (select all that apply)",
    options: ["Abduction of the arm", "Extension of the elbow", "Extension of the wrist", "Flexion of the elbow", "Flexion of the wrist", "Pronation of the forearm", "Supination of the forearm"],
    a: [1, 2], why: "This is the radial nerve, which crutches compress in the axilla, above its branches to triceps. 03.1 - Anatomy of the Muscles of the Arm (Week 8): the radial nerve supplies triceps behind the arm, so he cannot extend the elbow (“Extension of the elbow”: . 06.1 - Anatomy of the Muscles of the Distal Upper Extremity (Week 8): the posterior forearm, all radial, extends the wrist, so he has a wrist drop and cannot extend the wrist (“Extension of the wrist”: . “Supination of the forearm”: the posterior forearm also supinates through supinator, but 03.1 makes biceps brachii, on the musculocutaneous nerve, a strong supinator. Supination is weak, not lost. “Abduction of the arm” is deltoid (axillary nerve); “Flexion of the elbow” is brachialis and biceps (musculocutaneous); “Flexion of the wrist” and “Pronation of the forearm” are the anterior forearm (median and ulnar). All are spared." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m8-neurovascular-forearm-04", lec: L, ref: "#arteries", src: ["module-msk-Q74"],
    q: "A 31 year old male complains of numbness in his hand after a rugby game. After an EMG it is clear that he injured the nerve that courses posterior to his medial epicondyle. Describe the distribution of sensory loss he would experience.",
    options: ["Over the lateral 3.5 digits and palm of the hand", "Over the lateral aspect of the thumb", "Over the lateral forearm", "Over the medial 1.5 digits and palm of the hand", "Over the medial forearm"],
    a: 3, why: "The nerve behind the medial epicondyle is the ulnar nerve, which supplies the medial 1.5 digits and medial palm. The lateral 3.5 digits and palm belong to the median nerve, the lateral forearm to the lateral antebrachial cutaneous nerve, and the medial forearm to the medial antebrachial cutaneous nerve — a separate branch of the medial cord, which is why forearm sensation is spared in an ulnar nerve injury at the elbow." });

  // flag: Built from the Schulich Reviews high-yield slide on ulnar neuropathy at the elbow; checked against the upper-year note 07.2 - Clinical Approach to the Neurovascular Supply of the Distal Upper Extremity.
  Q2.sba({ id: "m8-neurovascular-forearm-05", lec: L, ref: "#arteries", src: ["reviews-msk-Q17"],
    q: "A 45-year-old office worker has numbness and tingling in the ring and little fingers, worst on waking. Tinel sign is positive at the medial elbow and there is no weakness. What is the best initial management?",
    options: ["Rigid wrist-hand orthosis worn at night only", "Night towel splint to limit elbow flexion", "Oral gabapentin", "Ulnar nerve transposition", "Corticosteroid injection at the wrist"],
    a: 1, why: "Ulnar neuropathy at the elbow (cubital tunnel) comes from leaning on the elbow, direct trauma, prolonged flexion during sleep, or nerve subluxation. It is reversible: avoid pressure and hyperflexion (towel splint or elbow pad overnight). Medications are not helpful; neurolysis or transposition is for failure. A wrist orthosis is the carpal tunnel treatment." });

})();
