/* 11.5 Seronegative Arthritides · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w11-seronegative";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q290, new-msk-Q292, new-msk-Q293
  Q2.sba({ id: "m11-seronegative-01", lec: L, ref: "#spa", src: ["hippo-msk-Q57"],
    q: "Over the phone, your friend Marnie tells you that she is sad because her manicurist made mean comments about her nails. Some insults include: “Your nails have pits and ridges, yellow dots and dark streaks, and are basically lifting right off. Your fingers also look like sausages.” Your friend is also stressed because she thinks she has relentless dandruff, pinkeye, and arthritis in her knees. You suspect your friend actually has a type of spondyloarthritis. Which is it?",
    options: ["Reactive arthritis", "Enteropathic arthritis", "Ankylosing spondylitis", "Psoriatic arthritis", "Sacroiliitis"],
    a: 3, why: "The mean manicurist's comments are the nail/finger changes found in psoriatic arthritis. The friend’s dandruff may be scalp psoriatic plaques and her pink eye is conjunctivitis (found in 20% of psoriatic arthritis cases)." });

  Q2.sata({ id: "m11-seronegative-02", lec: L, ref: "#spa", src: ["hippo-msk-Q71"],
    q: "Enthesitis related arthritis is… (choose all that are correct)",
    options: ["More common in girls", "Biphasic onset - at age 2-5 & at age 10-14", "30% go onto develop ankylosing spondylitis", "HLA B27 associated (50%)", "Can result in sacroiliitis, dactylitis, enthesopathy and peripheral involvement"],
    a: [2, 3, 4], why: "Enthesitis related arthritis is more common in boys, and the onset of age is often >10 years (early teens)." });

  // flag: Built from the Schulich Reviews high-yield slide on ankylosing spondylitis; checked against the upper-year note 05 - Seronegative Arthridites.
  Q2.sba({ id: "m11-seronegative-03", lec: L, ref: "#spa", src: ["reviews-msk-Q38"],
    q: "A 24-year-old man has 6 months of low back and buttock pain that wakes him in the second half of the night, with over an hour of morning stiffness that improves with exercise. Last year he had anterior uveitis. Chest expansion is reduced. Which investigation is most useful next?",
    options: ["Anti-CCP antibody", "Anti-nuclear antibody with ENA panel", "X-ray of the sacroiliac joints", "Serum uric acid", "Nerve conduction studies"],
    a: 2, why: "Inflammatory back pain (better with movement, second-half-of-night pain, long morning stiffness) with anterior uveitis and reduced chest expansion suggests ankylosing spondylitis. Investigate with a pelvic x-ray for sacroiliitis, CRP/ESR and HLA-B27; some patients show changes only on MRI." });

  // flag: Built from the Schulich Reviews high-yield slide on reactive arthritis; checked against the upper-year note 05 - Seronegative Arthridites.
  Q2.sba({ id: "m11-seronegative-04", lec: L, ref: "#spa", src: ["reviews-msk-Q39"],
    q: "Three weeks after an episode of urethritis, a 26-year-old man develops a painful swollen knee and ankle, red eyes and dysuria. Joint aspirate culture is negative. What is the most likely diagnosis?",
    options: ["Septic arthritis", "Rheumatoid arthritis", "Ankylosing spondylitis", "Reactive arthritis", "Acute gout"],
    a: 3, why: "Reactive arthritis follows a GI or GU infection by 1-3 weeks and is not an infection of the joint itself: \"can't see\" (conjunctivitis/uveitis), \"can't pee\" (urethritis), \"can't climb a tree\" (large-joint oligoarthritis). It is a clinical diagnosis and is often HLA-B27 positive." });

})();
