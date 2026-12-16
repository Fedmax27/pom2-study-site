/* 8.2 Clinical Approach to the Muscles of the Shoulder · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-muscles-of-the-shoulder";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q113, new-msk-Q220, workbook-msk-Q71
  Q2.sba({ id: "m8-muscles-of-the-shoulder-01", lec: L, ref: "#back-review", src: ["hippo-msk-Q13"],
    q: "You perform a physical exam on a patient has been complaining of progressive shoulder pain and they report a positive painful arc test. Which muscle is most likely implicated?",
    options: ["Infraspinatus", "Teres minor", "Both “Infraspinatus” and “Teres minor”", "Supraspinatus", "Both “Infraspinatus” and “Supraspinatus”"],
    a: 3, why: "A positive painful arc test is suggestive of supraspinatus impingement" });

  Q2.sba({ id: "m8-muscles-of-the-shoulder-02", lec: L, ref: "#back-review", src: ["hippo-msk-Q6"],
    q: "Which of the following physical exam findings is most consistent with bicipital tendonpathy?",
    options: ["Postive Speed’s test", "Postive Hawkin’s Test", "Positive Neer’s test", "Negative Yergasen’s test"],
    a: 0, why: "Postive Speed’s and Yergasen’s tests indicate bicepital tenonopathy. Positive Neer’s and Hawkin’s tests indicate rotator cuff impingement." });

  // flag: Built from the Schulich Reviews high-yield slide on rotator cuff disease staging; checked against the upper-year note 02.2 - Clinical Approach to the Muscles of the Shoulder.
  Q2.sba({ id: "m8-muscles-of-the-shoulder-03", lec: L, ref: "#back-review", src: ["reviews-msk-Q10"],
    q: "A 47-year-old painter has had shoulder pain with overhead work for a year despite education, NSAIDs and physiotherapy. MRI shows an inflamed but structurally intact rotator cuff (stage I). Which procedure fits this stage?",
    options: ["Rotator cuff repair", "Reverse shoulder arthroplasty", "Arthroscopic capsulectomy", "Inferior capsular shift", "Subacromial decompression"],
    a: 4, why: "Rotator cuff disease: stage I intact but inflamed, stage II partial-thickness defect, stage III full-thickness defect with the humeral head migrating up, and cuff arthropathy when the head abuts the acromion. Surgery (for ongoing pain, weakness or acute injury) is subacromial decompression for stage I, cuff repair for II-III, and arthroplasty for arthropathy." });

  Q2.sba({ id: "m8-muscles-of-the-shoulder-04", lec: L, ref: "#back-review", src: ["workbook-msk-Q8"],
    q: "A patient with moderate-severe shoulder pain, limited shoulder movement, and a normal X-ray, and no trauma presents to your office. Which of the following conditions is associated with this patient's presentation?",
    options: ["Gout", "Diabetes Mellitus", "Rheumatic Arthritis", "Systemic Lupus"],
    a: 1, why: "This patient likely has adhesive capsulitis (frozen shoulder) — pain, restricted movement, normal x-ray, no trauma — which is commonly associated with diabetes mellitus." });

  Q2.sba({ id: "m8-muscles-of-the-shoulder-05", lec: L, ref: "#pectoral",
    q: "After a right axillary lymph node dissection, Gail, 54, notices that the inner edge of her right shoulder blade lifts off her back when she pushes against a wall. Which nerve was injured?",
    options: ["Long thoracic nerve", "Axillary nerve at the quadrangular space", "Suprascapular nerve", "Thoracodorsal nerve", "Spinal accessory nerve"],
    a: 0, why: "Serratus anterior, supplied by the long thoracic nerve (C5–7) as it runs down the side of the chest wall, holds the medial border of the scapula against the ribs. Lose it — classically during axillary surgery — and the scapula wings when the patient pushes forward." });

  Q2.sba({ id: "m8-muscles-of-the-shoulder-06", lec: L, ref: "#rc-basics",
    q: "Tom, 62, can't start lifting his arm out to the side, but once the examiner raises it past about 20° he can continue the movement himself. Which muscle is likely torn?",
    options: ["Supraspinatus", "Deltoid", "Infraspinatus", "Teres major", "Subscapularis"],
    a: 0, why: "Supraspinatus initiates abduction (the first ~15°); the deltoid takes over after that. A patient with a supraspinatus tear struggles to start the movement but can continue it once the arm is helped past that range. Teres major is not part of the rotator cuff." });

  Q2.case({ id: "m8-muscles-of-the-shoulder-07", lec: L, ref: "#rc-exam",
    stem: "Diane, 49, a hairdresser, has had a year of right shoulder pain that is worst when she works with her arms raised and wakes her when she lies on that side. There was no injury. She has a painful arc between 60° and 120° of abduction, and the Neer and Hawkins tests reproduce her pain. Passive range of motion is full; active abduction is limited by pain.",
    parts: [
      { type: "sba", ref: "#rc-exam",
        q: "What is the most likely diagnosis?",
        options: ["Rotator cuff tendinopathy with impingement", "Adhesive capsulitis", "Glenohumeral osteoarthritis", "Anterior shoulder instability", "Cervical C5 radiculopathy"],
        a: 0, why: "Active range limited more than passive, a painful arc, and positive impingement signs (Neer, Hawkins) in a woman in her 40s doing overhead work is rotator cuff disease — the commonest shoulder disorder, mostly intrinsic tendon degeneration. Adhesive capsulitis loses passive range too, and OA shows on x-ray with crepitus and global loss." },
      { type: "sba", ref: "#rc-exam",
        q: "What is the mainstay of her treatment?",
        options: ["Physiotherapy, with education, activity changes and NSAIDs", "Urgent surgical repair", "Shoulder immobilization in a sling for 6 weeks", "Reverse shoulder arthroplasty", "Repeated monthly steroid injections"],
        a: 0, why: "Most patients with rotator cuff disease never need surgery. Physiotherapy is the mainstay, alongside education, activity modification and NSAIDs. Repair is for persistent pain or weakness despite this, or an acute traumatic tear; reverse arthroplasty is for cuff arthropathy. A sling invites stiffness." },
      { type: "sba", ref: "#rc-exam",
        add: "Twelve years later, aged 61, she has constant pain, can barely lift her arm, and her x-ray shows the humeral head riding up against the acromion with arthritic changes.",
        q: "What is the stage now, and its usual surgical treatment?",
        options: ["Cuff arthropathy, treated with a reverse shoulder arthroplasty", "A partial-thickness tear, treated with arthroscopic debridement", "Adhesive capsulitis, treated with manipulation", "Inflamed tendon, treated with physiotherapy", "Full-thickness tear, treated with a sling"],
        a: 0, why: "Rotator cuff disease progresses from inflamed tendon to partial then full-thickness tear and finally cuff arthropathy: without the cuff centring the humeral head, it migrates up under the acromion and the joint degenerates. The reverse shoulder arthroplasty lets the deltoid power the arm without a working cuff." }
    ],
    wrap: "Active < passive with a painful arc is cuff disease; physio first, repair for failure or acute tears, reverse arthroplasty for cuff arthropathy." });
  Q2.case({ id: "m8-muscles-of-the-shoulder-08", lec: L, ref: "#back-review", src: ["new-msk-Q113", "new-msk-Q220"],
    stem: "<p>A 45-year-old right-handed painter has had 2 months of sharp, stabbing pain at the base of her right neck and over the shoulder, starting after an unusually heavy workload. Reaching for a doorknob and lifting hurt, and the pain wakes her at night. It doesn't tingle or spread to the hand.</p><p>Bulk, tone, power and sensation in the arm are normal. Resisted external rotation and abduction of the right shoulder are painful. She is tender just in front of and below the tip of the acromion, and over the trapezius. Active internal rotation stops at 45° and active abduction at 90°, with a painful arc; passive range is nearly full, limited a little by pain.</p>",
    parts: [
      { type: "sba", ref: "#rc-exam", q: "What is the most likely diagnosis, and what does the pattern of restricted motion tell you?", options: ["Adhesive capsulitis; passive range is lost just as much as active range", "Glenohumeral osteoarthritis; passive range is lost with crepitus on movement", "Rotator cuff tendinopathy; active range is lost while passive range is kept", "C5 radiculopathy; the restriction is weakness from the compressed nerve root"], a: 2, why: "In rotator cuff disease <b>active range is lost while passive range is kept</b>, with impingement signs such as a painful arc; in adhesive capsulitis and arthritis, passive range is lost too. Pain on resisted external rotation and abduction loads the cuff (infraspinatus and supraspinatus), and overuse came first. Her nearly full passive range argues against <b>adhesive capsulitis</b> and <b>glenohumeral osteoarthritis</b>. Her bulk, power and sensation are normal, so it isn't a <b>C5 radiculopathy</b>." },
      { type: "sba", ref: "#rc-stages", q: "What is the most appropriate first step in management?", options: ["Arthroscopic repair of the rotator cuff", "Subacromial decompression surgery", "Reverse total shoulder replacement", "Physiotherapy, NSAIDs and education"], a: 3, why: "Every stage of rotator cuff disease starts with <b>education, activity modification, NSAIDs and physiotherapy</b> to recondition the cuff, with injections as the next option, and most patients never need surgery. Surgery is for pain or weakness that persists despite that, or an acute tear, and she has full power. <b>Rotator cuff repair</b> is for a partial or full-thickness tear when nonoperative care fails. <b>Subacromial decompression</b> also comes only after nonoperative care has failed. A <b>reverse shoulder replacement</b> is for cuff tear arthropathy: a massive tear with the humeral head riding up to the acromion." },
    ],
    wrap: "Active range lost, passive range kept and a painful arc: rotator cuff tendinopathy, treated first with education, NSAIDs and physiotherapy." });

  Q2.match({ id: "m8-muscles-of-the-shoulder-10", lec: L, ref: "#back-review", src: ["workbook-msk-Q71"],
    q: "Rotator cuff disease. Match each description to its stage.",
    options: ["Stage 1", "Stage 2", "Stage 3", "Stage 4", "Not rotator cuff disease: adhesive capsulitis"],
    items: [
      { q: "Tendon inflammation with no structural defect", a: 0 },
      { q: "A partial-thickness tear", a: 1 },
      { q: "A full-thickness tear", a: 2 },
      { q: "Rotator cuff arthropathy", a: 3 }
    ],
    why: "Rotator cuff disease progresses through four stages: inflamed tendon without a defect, then a partial-thickness tear, then a full-thickness tear, and finally cuff arthropathy, when the unbalanced humeral head rides up and the joint degenerates. Adhesive capsulitis is a separate disease of the capsule, with loss of passive as well as active range." });
})();
