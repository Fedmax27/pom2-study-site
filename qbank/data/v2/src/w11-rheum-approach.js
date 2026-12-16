/* 11.R Approach to Rheumatology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w11-rheum-approach";
  Q2.sba({ id: "m11-rheum-approach-01", lec: L, ref: "#flowchart",
    q: "Gord, 58, arrives with one hot, swollen, exquisitely painful knee that started yesterday. He is afebrile and has had gout before. What is the required next step?",
    options: ["Aspirate the joint now for cell count, culture and Gram stain, and crystals", "Treat the gout flare he recognizes with an anti-inflammatory and review him next week", "Order serum urate and treat if it is high", "Start antibiotics only if fever develops", "X-ray the knee first"],
    a: 0, why: "One hot joint is septic arthritis until the aspirate says otherwise — fever or not, and a gout history does not protect him; gout, pseudogout and infection can look identical, and crystals in the fluid do not exclude infection. The aspirate goes for the 3 C's: cell count, culture with Gram stain, and crystals. Serum urate is unreliable during an attack." });

  Q2.sba({ id: "m11-rheum-approach-02", lec: L, ref: "#flowchart",
    q: "Two patients have stiff hands. Vera's stiffness lasts two hours each morning and loosens as she works; Stan's lasts fifteen minutes and his pain worsens the more he uses his hands, with bony, cool enlargement. How do you classify them?",
    options: ["Vera inflammatory, Stan mechanical (osteoarthritis)", "Both inflammatory", "Vera mechanical (osteoarthritis), Stan inflammatory arthritis", "Both mechanical", "Neither can be classified until ESR, CRP and rheumatoid factor return"],
    a: 0, why: "Stiffness over 60 minutes that improves with use, in warm swollen joints, is inflammatory; stiffness under 30 minutes that worsens with use, in bony cool joints, is mechanical — osteoarthritis. This single history split drives the whole rheumatology approach before any test is ordered." });

  Q2.sba({ id: "m11-rheum-approach-03", lec: L, ref: "#flowchart",
    q: "Fatima, 42, has six weeks of symmetric pain and swelling in the small joints of both hands — metacarpophalangeal joints and wrists — with 90 minutes of morning stiffness. Her distal interphalangeal joints are spared. Which diagnosis fits this pattern?",
    options: ["Rheumatoid arthritis", "Osteoarthritis", "Gout", "A seronegative spondyloarthritis", "Fibromyalgia"],
    a: 0, why: "Count, time and map: a chronic symmetric polyarthritis of the small joints — MCPs and wrists, sparing the DIPs — is rheumatoid arthritis. Osteoarthritis picks the DIPs, first carpometacarpal, knees and hips; gout comes in attacks at the first MTP; spondyloarthritis is asymmetric with spine and enthesis disease; fibromyalgia has widespread pain with a normal joint exam." });

  Q2.sba({ id: "m11-rheum-approach-04", lec: L, ref: "#flowchart",
    q: "Olive, 71, has a new temporal headache, scalp tenderness and pain in her jaw when chewing. Her vision is currently normal. What does the framework say to do?",
    options: ["Draw ESR and CRP and start prednisone today, not after the biopsy", "Book a temporal artery biopsy first and start treatment only if it is positive", "Order a head CT first", "Trial a triptan for a probable migraine", "Refer routinely to rheumatology and hold all treatment until she is seen"],
    a: 0, why: "Over 50 with a new headache is giant cell arteritis until proven otherwise, and jaw claudication makes it likelier still. The sequence is ESR and CRP then steroids the same day, because the untreated risk is irreversible vision loss; the biopsy can follow treatment without losing its value. Waiting for confirmation is the classic error." });

  Q2.sba({ id: "m11-rheum-approach-05", lec: L, ref: "#flowchart",
    q: "Priya, 36, has knee pain. On exam, passive movement of the knee is painless with full range, but resisted knee extension reproduces one tender spot just below the patella. There is no effusion. What does this pattern tell you?",
    options: ["The problem is a tendon or enthesis, not the joint itself", "The joint itself is inflamed and should be aspirated for crystals", "This is early osteoarthritis", "This is referred hip pain", "This is fibromyalgia"],
    a: 0, why: "Is it the joint? Pain on passive movement with swelling says yes; pain only at one spot on resisted movement, with painless passive range, says tendon, bursa or enthesis — here patellar tendinopathy. Widespread pain with a wholly normal exam points instead to fibromyalgia. This sorting step decides whether any joint work-up is needed at all." });

  Q2.sba({ id: "m11-rheum-approach-06", lec: L, ref: "#flowchart",
    q: "Which of these is an appropriate confirmatory use of a rheumatology test, rather than a fishing expedition?",
    options: ["Rheumatoid factor and anti-CCP, once, for six weeks of symmetric small-joint polyarthritis", "A screening ANA in anyone with fatigue and aches, to catch early connective tissue disease", "Serum urate during an acute attack to rule gout in or out", "Repeating a positive ANA monthly, so a rising titre warns of an impending lupus flare", "HLA-B27 in every patient with back pain"],
    a: 0, why: "Test to confirm, not to fish: serology follows a clinical pattern. Six weeks of symmetric small-joint arthritis is the RA picture, so RF and anti-CCP (once) are confirmatory. The ANA screens nobody — negative rules out lupus, positive alone means little; urate misleads during a gout attack; and HLA-B27 with sacroiliac imaging is for inflammatory back pain only." });
})();
