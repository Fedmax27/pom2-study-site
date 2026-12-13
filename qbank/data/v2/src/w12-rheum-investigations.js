/* 12.2 Rheumatology Investigations · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-rheum-investigations";
  // SKIPPED (pairing/unkeyed/free): hippo-msk-Q49, new-msk-Q301
  // note: LETTER REF
  Q2.sba({ id: "m12-rheum-investigations-01", lec: L, ref: "#rf-ccp", src: ["hippo-msk-Q50"],
    q: "In which of the following cases is ordering an ANA indicated? Choose 1",
    options: ["A family doctor is unsure if a patient has an autoimmune disorder and the patient had a negative ANA result last year (no new symptoms).", "A rheumatologist wants to follow a SLE patient’s progress/response to treatment.", "A patient presents to the ER with delirium, acute pericarditis, fever, alopecia, and proteinuria.", "A patient is presenting with swollen and achy knees that are stiff (<30 min every morning), prone to night pain, and have a reduced ROM."],
    a: 2, why: "In answer “A patient presents to the ER with delirium, acute pe…”, the patient actually fulfills multiple clinical domains for SLE. Since an autoimmune CTD is suspected, ANA can be ordered. ANA is not ordered if there was a negative ANA in the past. It is also not ordered to follow a patient. Case “A patient is presenting with swollen and achy knees…” describes a patient with osteoarthritis (not inflammatory = no ANA needed)." });

  Q2.sba({ id: "m12-rheum-investigations-02", lec: L, ref: "#rf-ccp",
    q: "Paula, 34, has fatigue and diffuse aches, with a normal exam. Her family doctor ordered an ANA, which returned positive at 1:80. What should you tell her?",
    options: ["A positive ANA alone means very little: a third of healthy women are positive, and SLE needs clinical features", "She probably has early lupus and needs anti-dsDNA and ENA now", "The ANA should be repeated monthly to watch the titre", "She should start hydroxychloroquine while awaiting rheumatology", "A positive ANA confirms a connective tissue disease of some kind"],
    a: 0, why: "No rheumatologic diagnosis is made by a blood test alone. Roughly 1 in 3 women have a positive ANA while SLE affects about 1 in 1,000, so without clinical features a positive test is almost always a false alarm. The ANA earns its keep the other way round: a negative result argues strongly against SLE. Never repeat a positive one." });

  Q2.sba({ id: "m12-rheum-investigations-03", lec: L, ref: "#rf-ccp",
    q: "Theo has a positive ANA and clinical features of lupus. Which statement about anti-dsDNA is correct?",
    options: ["It is specific for SLE but present in only about half of patients, and it tracks disease activity and nephritis", "It is positive in nearly all SLE and rules the disease out when negative", "It should be ordered in anyone with joint pain regardless of the ANA", "It is the test that defines gout", "A positive anti-dsDNA in a healthy person still means SLE"],
    a: 0, why: "Anti-dsDNA is ordered only when the ANA is positive and SLE is suspected. It is specific — a true positive strongly supports lupus — but insensitive, found in only about 50%, so a negative result excludes nothing. Its level tracks activity and particularly lupus nephritis, which is why rheumatologists follow it." });

  Q2.sba({ id: "m12-rheum-investigations-04", lec: L, ref: "#rf-ccp",
    q: "Which pairing about rheumatoid serology is correct?",
    options: ["Rheumatoid factor is an antibody against the Fc of IgG and also occurs in hepatitis C and healthy older people; anti-CCP is the more specific test", "Rheumatoid factor is specific for RA; anti-CCP is the sensitive screening test", "Both tests must be positive before RA can be diagnosed", "Anti-CCP positivity predicts milder, non-erosive disease", "Rheumatoid factor directly causes the joint erosions"],
    a: 0, why: "RF is an antibody — usually IgM — directed at the Fc portion of IgG; it appears in RA but also in other connective tissue diseases, hepatitis C and healthy elderly people, so it is not specific. Anti-CCP is fairly specific for RA. Either antibody marks more severe, erosive disease, and seronegative RA still exists: the diagnosis is clinical." });

  Q2.sba({ id: "m12-rheum-investigations-05", lec: L, ref: "#rf-ccp",
    q: "Which rheumatologic diagnosis CAN be made by a laboratory test alone?",
    options: ["Gout, by urate crystals inside cells in synovial fluid", "Systemic lupus erythematosus, by a high-titre ANA", "Rheumatoid arthritis, by anti-CCP", "Granulomatosis with polyangiitis, by c-ANCA", "Ankylosing spondylitis, by HLA-B27"],
    a: 0, why: "The lecture's one exception to 'no diagnosis by blood test': gout, where needle-shaped urate crystals engulfed by cells in synovial fluid are the disease. Every antibody test — ANA, anti-CCP, ANCA, HLA-B27 — only ever supports or weakens a clinical suspicion; none makes the diagnosis by itself." });
})();
