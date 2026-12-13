/* 7.1 Introduction to MSK Anatomy · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w7-intro-msk-anatomy";
  Q2.sba({ id: "m7-intro-msk-anatomy-01", lec: L, ref: "#terminology", src: ["new-msk-Q1"],
    q: "Consider two 50 year old patients with knee pain… Man #1: Man #1 Onset 6-12 months ago (no clear precipitant) Location Medial and lateral knee Duration Episodic, minutes-hours Characteristics Aching, throbbing Aggravating / alleviating Walking up and down stairs, running Associated features Similar pain in contralateral knee (though less severe) Radiation (of pain) Minimal Severity 4/10 on average (up to 8/10 at times)\nDiagnosis? (verbatim; the case sets the two men side by side and asks once, banked here as one question per man)",
    options: ["Gout", "Osteoarthritis", "Rheumatoid arthritis", "Septic arthritis"],
    a: 1, why: "The notes' answer labels Man #1 \"Degenerative (Osteoarthritis)\". Every row matches the degenerative pattern in the notes: pain with activity (stairs, running), gradual onset over months with no precipitant, episodic rather than constant, and the other knee going the same way. “Gout”, “Rheumatoid arthritis” are the inflammatory arthritides the notes name; the inflammatory pattern is pain at rest, morning stiffness, swelling, warmth and redness, none of which he has. septic arthritis is inflammatory too, and the notes add fever, weight loss and constitutional symptoms \"esp if infection\"; he has none." });

  Q2.sba({ id: "m7-intro-msk-anatomy-02", lec: L, ref: "#terminology", src: ["new-msk-Q2"],
    q: "Consider two 50 year old patients with knee pain… Man #2: Man #2 Onset 4 days ago (similar event 1 year ago) Location Whole knee Duration Constant Characteristics Sharp/intense Aggravating / alleviating Any touch/pressure to the area Associated features Significant swelling, redness Radiation (of pain) Minimal Severity 8/10\nDiagnosis? (verbatim; the case sets the two men side by side and asks once, banked here as one question per man)",
    options: ["Septic arthritis", "Rheumatoid arthritis", "Osteoarthritis", "Gout"],
    a: 3, why: "The lecture's reveal labels Man #2 \"Inflammatory (gout)\". He has the inflammatory pattern the lecture describes: acute onset, constant pain, significant swelling and redness, and the attack has happened before. osteoarthritis is the degenerative pattern (pain with activity, better with rest, gradual onset): that is Man #1. A septic arthritis is inflammatory, but the lecture ties fever, weight loss and constitutional symptoms to infection, and none are given; a similar attack a year ago that settled also argues against it. the lecture names rheumatoid arthritis as another inflammatory arthritis but does not teach how to tell it from gout; it answers this case with gout, a recurrent attack in one joint. The rheumatology lectures come back to this." });

  Q2.sba({ id: "m7-intro-msk-anatomy-03", lec: L, ref: "#terminology", src: ["new-msk-Q3"],
    q: "Three Dropped Feet (aka dorsiflexion weakness). Foot #1: Inability to dorsiflex · Sudden onset · No sensory loss · Pain to palpation dorsum of foot, pain with resisted dorsiflexion testing · Sports injury\nWhich of the following is the most likely diagnosis?",
    options: ["Tendon rupture", "L5 radiculopathy", "Common peroneal nerve injury", "Injury to the lumbosacral plexus"],
    a: 0, why: "The case reveals tendon rupture. The weakness pattern table gives MSK weakness from a tear: usually painful, acute, no objective sensory abnormalities. Foot #1 is painful at the dorsum of the foot and on resisted dorsiflexion, with no sensory loss, after a sports injury. “L5 radiculopathy”, “Common peroneal nerve injury” are nerve injuries, and both of the lecture's nerve feet have sensory loss in that nerve's or root's territory. the lumbosacral plexus is one of the sites the lecture's localization diagram shows along the path, but a plexus lesion is a nerve lesion and would bring sensory change too." });

  // flag: The notes spell it "laproscopic" (laparoscopic). Copied as written.
  Q2.sba({ id: "m7-intro-msk-anatomy-04", lec: L, ref: "#terminology", src: ["new-msk-Q4"],
    q: "Three Dropped Feet (aka dorsiflexion weakness). Foot #2: Inability to dorsiflex · Sudden onset · Sensory loss lateral leg · No pain ankle/foot; sensitive to pressure at fibular head · Post-op laproscopic cholecystectomy\nWhich of the following is the most likely diagnosis?",
    options: ["Tendon rupture", "L5 radiculopathy", "Common peroneal nerve injury", "Injury to the lumbosacral plexus"],
    a: 2, why: "The case reveals common peroneal nerve injury. It is the lower motor neuron pattern in the lecture's weakness table: sensory abnormality confined to that nerve's territory (the lateral leg), with the tender spot over the fibular head, where the lecture's localization diagram puts the common peroneal nerve. Nothing hurts at the ankle or foot, and the story is a surgery, not an injury to the leg. A a tendon rupture has no sensory loss and hurts at the tendon (Foot #1). an L5 root lesion brings back pain and numbness onto the dorsal foot as well (Foot #3). nothing in the history or exam localizes above the knee; the tenderness sits at the fibular head." });

  // flag: The lecture reads "with heavy boxy" (box). Copied as written.
  Q2.sba({ id: "m7-intro-msk-anatomy-05", lec: L, ref: "#terminology", src: ["new-msk-Q5"],
    q: "Three Dropped Feet (aka dorsiflexion weakness). Foot #3: Inability to dorsiflex · Sudden onset · Decreased sensation lateral leg and dorsal foot · Painful from back down to toes · Started after lifting and twisting with heavy boxy\nWhich of the following is the most likely diagnosis?",
    options: ["Tendon rupture", "L5 radiculopathy", "Common peroneal nerve injury", "Injury to the lumbosacral plexus"],
    a: 1, why: "The lecture reveals L5 radiculopathy (spinal root injury). The pain runs from the back down to the toes and the numbness covers the lateral leg and the dorsum of the foot, the L5 dermatome in the non-mechanical lecture's root table; lifting and twisting is the story of an acute disc herniation, which in the lumbar spine hits the root below (an L4/5 disc → L5). A a tendon rupture has no sensory loss (Foot #1). a common peroneal lesion is numb on the lateral leg only, tender at the fibular head, with no back pain (Foot #2). the plexus sits below the root on the lecture's diagram; pain starting in the back after lifting localizes to the root." });

  Q2.sba({ id: "m7-intro-msk-anatomy-06", lec: L, ref: "#terminology", src: ["workbook-msk-Q1"],
    q: "The WHO definition of impairment is:",
    options: ["Any loss or abnormality of psychological, physiological or anatomical structure/function", "The inability of a person to perform at a satisfactory level in an activity in which they want to succeed", "Any loss or abnormality of technical expertise previously possessed by an individual", "Everyone is impaired"],
    a: 0, why: "Any loss or abnormality of psychological, physiological or anatomical structure/function. Contrast with disability in Q2 — impairment is just the lack of function." });

  Q2.sba({ id: "m7-intro-msk-anatomy-07", lec: L, ref: "#terminology", src: ["workbook-msk-Q2"],
    q: "The WHO definition of disability is:",
    options: ["Any activity that creates an improvement in the ability of an individual to perform, accomplish, or complete an activity in the manner beyond their baseline performance", "Any activity limitation that creates a difficulty in the performance, accomplishment, or completion of an activity in the manner or within the range considered normal", "The inability to achieve satisfactory performance levels in competitive athletics", "Both “Any activity that creates an improvement in the ability o…” and “Any activity limitation that creates a difficulty in the…”"],
    a: 1, why: "Disability is any restriction or lack of ability to perform an activity in the manner or within the range considered normal for a human being. This is different from impairment (Q1), which is just lack of function. Disability is about the inability to achieve goals because of that lack of function — you can have an impairment, such as a minor limp, that results in no disability at all." });

  // flag: The key gives the letter only.
  Q2.sba({ id: "m7-intro-msk-anatomy-08", lec: L, ref: "#terminology", src: ["workbook-msk-Q68"],
    q: "What are the three components of an MSK functional history?",
    options: ["Injury, disability, treatment", "Impairment, disability, residual symptoms", "Injury, disability, handicap", "Impairment, disability, handicap", "Injury, handicap, residual symptoms"],
    a: 3, why: "Impairment, disability, handicap — the WHO triad, whose first two terms are defined in Q1 and Q2." });

  Q2.sba({ id: "m7-intro-msk-anatomy-09", lec: L, ref: "#terminology", src: ["workbook-msk-Q75"],
    q: "_______ cells are responsible for building bone while ________ cells are responsible for reabsorbing bone. These two cells are referred to collectively as the ______________.",
    options: ["Osteoblasts, osteoclasts, basic multicellular unit", "Osteoclasts, osteoblasts, basic multicellular unit", "Osteoblasts, osteoclasts, osteoid unit", "Osteoclasts, osteoblasts, osteoid unit"],
    a: 0, why: "Osteoblasts (bone building) + osteoclasts (bone resorbing) = the basic multicellular unit. Osteoblast vs. osteocyte — the key's own note, worth keeping: osteoblasts produce the non-cellular bone structure (collagen and matrix proteins) and are the major builders of bone tissue. Osteoblasts transform into osteocytes once they surround themselves with bone tissue, at which point the osteocytes maintain and slowly replace bone over time." });

  Q2.sba({ id: "m7-intro-msk-anatomy-10", lec: L, ref: "#terminology", src: ["workbook-msk-Q77"],
    q: "What are the anatomical regions of long bones from middle to ends?",
    options: ["Epiphysis, growth plate, metaphysis, diaphysis", "Epiphysis, metaphysis, growth plate, diaphysis", "Metaphysis, growth plate, diaphysis, epiphysis", "Diaphysis, metaphysis, growth plate, epiphysis", "Diaphysis, growth plate, metaphysis, epiphysis"],
    a: 3, why: "From middle to ends: diaphysis (middle portion) → metaphysis → growth plate → epiphysis. The epiphysis is covered in articular cartilage. Note this is the reverse reading of the same sequence that defines the fracture terms in Q19 (diaphyseal vs. metaphyseal vs. intra-articular)." });

})();
