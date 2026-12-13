/* 11.3 Approach to Polyarthritis · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w11-polyarthritis";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q289, new-msk-Q291, new-msk-Q294, new-msk-Q295, new-msk-Q296, new-msk-Q299, new-msk-Q309, new-msk-Q310, new-msk-Q315
  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 02 - Approach to Polyarthritis , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "m11-polyarthritis-01", lec: L, ref: "#classification", src: ["hippo-msk-Q69"],
    q: "Which of the following affects Sacroiliac joints?",
    options: ["Connective Tissue Disease associated arthritis", "Rheumatoid arthritis", "Seronegative arthritis", "Osteoarthritis"],
    a: 2, why: "From 02 - Approach to Polyarthritis. The lecture's rule is flat: whenever the sacroiliac joint is involved, think seronegative spondyloarthropathy (ankylosing spondylitis, psoriatic, IBD-associated, reactive). Axial disease with asymmetric large peripheral joints is their pattern, and inflammatory back pain (better with movement, worse in the second half of the night) goes with it. “Connective Tissue Disease associated arthritis”, “Rheumatoid arthritis” fail: CTD arthritis and RA are symmetric small- and large-joint peripheral diseases. “Osteoarthritis” fails: OA targets weight-bearing joints, the 1st CMC and DIPs; its spine disease is facet OA, not sacroiliitis." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 02 - Approach to Polyarthritis , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "m11-polyarthritis-02", lec: L, ref: "#classification", src: ["hippo-msk-Q70"],
    q: "Which of the following favour small joints in the hand and feet, and spares distal phalangeal joints?",
    options: ["Osteoarthritis", "Seronegative arthritis", "Infectious arthritis", "Rheumatoid arthritis"],
    a: 3, why: "From 02 - Approach to Polyarthritis. The distribution table is the discriminator: MCP joints point to RA, and the DIP joints are usually SPARED in RA and other connective tissue diseases. Symmetric small- and large-joint involvement completes the RA pattern. “Osteoarthritis” fails: OA is one of the diseases that does hit the DIPs (with the 1st CMC). “Seronegative arthritis” fails: seronegative disease is axial (SI joints, spine) with asymmetric large joints, and psoriatic arthritis also targets the DIPs. “Infectious arthritis” fails: infection is typically a single hot joint, not a symmetric small-joint pattern." });

  Q2.sba({ id: "m11-polyarthritis-03", lec: L, ref: "#classification", src: ["module-msk-Q135"],
    q: "A patient presents with persistent right wrist pain and swelling. 3 weeks later, the right 2nd to 5th MCPs become affected, in addition to the existing right wrist pain. Another 6 weeks later, the left knee and left wrist also start to swell and become painful. The course of this patient’s arthritis is best described as…",
    options: ["Acute, episodic", "Acute, migratory", "Chronic, migratory", "Chronic, additive/progressive"],
    a: 3, why: "The patient has had symptoms for at least 9 weeks, so this is considered chronic polyarthritis. The joints symptoms are persistent and there are progressively more joints becoming involved in the disease process. This is a common pattern for rheumatoid arthritis" });

  // flag: Built from the Schulich Reviews high-yield slide on RA versus psoriatic arthritis joint pattern; checked against the upper-year note 02 - Approach to Polyarthritis.
  Q2.sba({ id: "m11-polyarthritis-04", lec: L, ref: "#classification", src: ["reviews-msk-Q37"],
    q: "A 40-year-old man has swelling of several DIP joints, one whole \"sausage\" toe, and pitting of his fingernails. What is the most likely diagnosis?",
    options: ["Rheumatoid arthritis", "Psoriatic arthritis", "Systemic lupus erythematosus", "Polyarticular gout", "Primary osteoarthritis"],
    a: 1, why: "DIP involvement points to psoriatic arthritis or OA; RA and the other CTDs usually spare the DIPs. Psoriatic arthritis adds dactylitis, enthesitis and nail changes (pitting, onycholysis) and is a clinical diagnosis. RA is symmetric small-joint arthritis of the hands and feet with more than an hour of morning stiffness." });

})();
