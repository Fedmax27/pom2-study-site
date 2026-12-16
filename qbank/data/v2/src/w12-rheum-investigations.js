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
    options: ["Alone it means little: many healthy women are ANA positive, and lupus needs clinical features", "She probably has early lupus and needs anti-dsDNA and ENA now", "The ANA should be repeated monthly to watch the titre", "She should start hydroxychloroquine while awaiting rheumatology", "A positive ANA confirms a connective tissue disease of some kind, even if the exact one is unclear"],
    a: 0, why: "No rheumatologic diagnosis is made by a blood test alone. Roughly 1 in 3 women have a positive ANA while SLE affects about 1 in 1,000, so without clinical features a positive test is almost always a false alarm. The ANA earns its keep the other way round: a negative result argues strongly against SLE. Never repeat a positive one." });

  Q2.sba({ id: "m12-rheum-investigations-03", lec: L, ref: "#rf-ccp",
    q: "Theo has a positive ANA and clinical features of lupus. Which statement about anti-dsDNA is correct?",
    options: ["Specific for lupus but present in only about half, and it tracks activity and nephritis", "It is positive in nearly all patients with lupus, so a negative result rules the disease out", "It should be ordered in anyone with joint pain regardless of the ANA", "It is the test that defines gout", "A positive anti-dsDNA in a healthy person still means lupus, even with no symptoms or organ involvement"],
    a: 0, why: "Anti-dsDNA is ordered only when the ANA is positive and SLE is suspected. It is specific — a true positive strongly supports lupus — but insensitive, found in only about 50%, so a negative result excludes nothing. Its level tracks activity and particularly lupus nephritis, which is why rheumatologists follow it." });

  Q2.sba({ id: "m12-rheum-investigations-04", lec: L, ref: "#rf-ccp",
    q: "Which pairing about rheumatoid serology is correct?",
    options: ["Rheumatoid factor also occurs in hepatitis C and healthy older people; anti-CCP is more specific", "Rheumatoid factor is specific for rheumatoid arthritis; anti-CCP is the sensitive screening test", "Both tests must be positive before RA can be diagnosed", "Anti-CCP positivity predicts milder, non-erosive disease", "Rheumatoid factor directly causes the joint erosions"],
    a: 0, why: "RF is an antibody — usually IgM — directed at the Fc portion of IgG; it appears in RA but also in other connective tissue diseases, hepatitis C and healthy elderly people, so it is not specific. Anti-CCP is fairly specific for RA. Either antibody marks more severe, erosive disease, and seronegative RA still exists: the diagnosis is clinical." });

  Q2.sba({ id: "m12-rheum-investigations-05", lec: L, ref: "#rf-ccp",
    q: "Which rheumatologic diagnosis CAN be made by a laboratory test alone?",
    options: ["Gout, by urate crystals inside cells in synovial fluid", "Systemic lupus erythematosus, by a high-titre ANA with a speckled pattern", "Rheumatoid arthritis, by anti-CCP", "Granulomatosis with polyangiitis, by a positive c-ANCA titre", "Ankylosing spondylitis, by HLA-B27"],
    a: 0, why: "The lecture's one exception to 'no diagnosis by blood test': gout, where needle-shaped urate crystals engulfed by cells in synovial fluid are the disease. Every antibody test — ANA, anti-CCP, ANCA, HLA-B27 — only ever supports or weakens a clinical suspicion; none makes the diagnosis by itself." });
  // NOTE (classmate): The session notes order C3 and C4 and say minocycline-induced lupus is often p-ANCA positive with hepatitis. On complement, the slides say "Waste of $ for you to order it if you are not a specialist" (Pope, Lab tests, slide 19) and list it only as "Maybe: Complement levels: C3, C4, CH50" (Pope, Connective Tissue Disorders), although low C3 or C4 scores points on the 2019 EULAR/ACR criteria and Jiang's "Lupus and seroconcordance" slide tracks it with disease activity. The slides do not link p-ANCA to minocycline: ANCA appears only in Barra's vasculitis deck (c-ANCA in GPA, p-ANCA in MPA and EGPA). The slides were followed, so the keyed option leaves both out. The option now includes ESR, which Pope's "SLE Initial Labs" slide lists.
  Q2.sba({ id: "m12-rheum-investigations-06", lec: L, ref: "#rf-ccp", src: ["new-msk-Q301"],
    q: "<p>Ana, 17, has pleuritic chest pain, symmetric polyarthritis, a photosensitive malar rash, oral and nasal ulcers and hair loss, and takes minocycline. You suspect SLE but must exclude drug-induced lupus.</p><p>Which investigation plan is best?</p>",
    options: ["Anti-dsDNA first, then an ANA only if the anti-dsDNA comes back positive, to save on testing", "ANA, then anti-dsDNA, anti-Sm, anti-histone; CBC, ESR, creatinine, urinalysis; ECG, chest X-ray", "RF and anti-CCP alone, since this is a symmetric small-joint polyarthritis in a young woman", "No tests: lupus is a clinical diagnosis, so start high-dose prednisone and see whether she responds"],
    a: 1, why: "Slides (Pope, Connective Tissue Disorders, \"SLE Initial Labs To Consider Ordering\"): CBC with differential (hematologic abnormalities), ESR, creatinine and urinalysis (renal involvement), ANA as the screening test, \"Maybe ENA Panel\", and \"Don't order anti-DNA unless if ANA is positive\". Tests serve diagnosis, prognosis and treatment safety (Pope, \"So what tests are you going to order?\"). The ANA is positive in over 95% of SLE; anti-dsDNA is \"very specific for SLE but very insensitive\" (about 50%) and \"correlates with renal SLE\"; anti-Sm is \"fairly specific for SLE\" (Pope, Lab tests, slides 14, 16 and 18). Jiang's ENA slide pairs anti-histone with drug-induced lupus. Pope's hematologic criterion: hemolytic anemia is \"Usually Coomb's test positive\". Pericarditis has \"characteristic changes on electrocardiogram\" and pleuritis is \"often associated with a pleural effusion\", which justifies the ECG and chest X-ray. The session notes add antiphospholipid antibodies, anti-Ro and anti-La (Pope: Ro raises the risk of congenital heart block) and liver enzymes. A ⚠ Pope (Lab tests, slide 22): \"NO, order the ANA first and only if positive order the anti-DNA\", and \"A double stranded DNA cannot occur with a negative ANA\" (Connective Tissue Disorders). C Jiang: RF and anti-CCP are for suspected rheumatoid arthritis, and RF is also positive in SLE (Jiang's RF slide), so they cannot answer the lupus question. D Pope's SLE work-up is a set of tests, and Boyd keeps high-dose steroid for serious or life-threatening disease." });
  Q2.match({ id: "m12-rheum-investigations-07", lec: L, ref: "#rf-ccp", src: ["hippo-msk-Q49"],
    q: "Rheumatology tests. Match each condition to its best set of investigations.",
    options: ["ANA, then anti-dsDNA and anti-Smith if the ANA is positive", "Creatine kinase, ESR and ANA", "CBC, ANA, ESR, rheumatoid factor, anti-Ro (SSA) and anti-La (SSB)", "ANA with a nucleolar pattern and anti-Scl-70 (topoisomerase I)", "ANCA with PR3 and MPO", "HLA-B27, ESR, CRP and CBC"],
    items: [
      { q: "Systemic lupus erythematosus", a: 0 },
      { q: "Inflammatory myositis", a: 1 },
      { q: "Sjögren's syndrome", a: 2 },
      { q: "Systemic sclerosis (scleroderma)", a: 3 },
      { q: "ANCA-associated vasculitis", a: 4 },
      { q: "Enthesitis-related arthritis", a: 5 }
    ],
    why: "Lupus: a sensitive ANA first, then the specific anti-dsDNA and anti-Smith if it is positive. Myositis: creatine kinase shows the muscle damage. Sjögren's: anti-Ro and anti-La, often with a positive rheumatoid factor. Scleroderma: a nucleolar ANA and anti-Scl-70 for diffuse disease. Vasculitis: ANCA with PR3 or MPO. Enthesitis-related arthritis is a spondyloarthritis, so HLA-B27 and inflammatory markers." });
})();
