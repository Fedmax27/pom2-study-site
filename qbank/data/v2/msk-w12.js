/* msk-w12: bundled from qbank/data/v2/src/ by qbank/tools/bundle_v2.py. Edit the src files, not this one. */

/* 12.1 Rheumatology Treatment · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-rheum-treatment";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q246, new-msk-Q297, new-msk-Q298, new-msk-Q311, new-msk-Q313, new-msk-Q314, new-msk-Q317, new-msk-Q318, new-msk-Q319, new-msk-Q320
  Q2.sba({ id: "m12-rheum-treatment-01", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q58"],
    q: "Over the phone, your friend Marnie tells you that she is sad because her manicurist made mean comments about her nails. Some insults include: “Your nails have pits and ridges, yellow dots and dark streaks, and are basically lifting right off. Your fingers also look like sausages.” Your friend is also stressed because she thinks she has relentless dandruff, pinkeye, and arthritis in her knees. You suspect your friend actually has a type of spondyloarthritis.\nBeside giving emotional support, you want to help Marnie in some way. You recommend all of the following csDMARDs (conventional synthetic disease-modifying antirheumatic drugs) but tell her to avoid which one?",
    options: ["Methotrexate", "Sulfasalazine", "Hydroxychloroquine", "Leflunomide"],
    a: 2, why: "Hydroxychloroquine is often avoided due to case reports of severe psoriasis flares." });

  // note: LETTER REF
  Q2.sba({ id: "m12-rheum-treatment-02", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q60"],
    q: "Which of the following cases likely has polymyalgia rheumatica?",
    options: ["A 64 y.o patient who has a history of giant cell arteritis presents with new weight loss and also pain in shoulder and hip.", "A 43 y.o male presenting with pain and stiffness in the shoulder and hip girdles with profound morning stiffness and fatigue.", "A 56 y.o febrile female presenting with pain in just her left shoulder, which is also warm and swollen.", "A 73 y.o patient with long-standing pain in hip (which is not stiff), worse with activity. Her shoulder muscles has weakness but no pain. They sadly have not responded to prednisone that you previously prescribed."],
    a: 0, why: "Giant cell arteritis often occurs with polymyalgia rheumatica. “A 43 y.o male presenting with pain and stiffness in…” is not correct because polymyalgia rheumatica only affects people older than 50. “A 56 y.o febrile female presenting with pain in just…” is likely septic arthritis (bacterial monoarthritis). “A 73 y.o patient with long-standing pain in hip (whi…” is likely hip osteoarthritis and shoulder myositis. Polymyalgia rheumatica won’t have muscle weakness and should respond dramatically to prednisone." });

  Q2.sba({ id: "m12-rheum-treatment-03", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q63"],
    q: "Your 45 year old male patient comes in for regular blood work. Results show that he has elevated uric acid. What are your next steps? Choose the best answer.",
    options: ["Start allopurinol", "Advise him to start eating more seafood", "Reassurance", "Aspirate his knee joint"],
    a: 2, why: "Hyperuricemia does not necessarily mean gout. In this case, this patient does not have any symptoms of gout (i.e., swollen joint, red, painful). Therefore, doing further investigations and/or treatment is unnecessary. Furthermore, if you patient has gout, you should advise them to decrease the amount of seafood in their diet; and we typically do not prescribe allopurinol right away (unless it is debilitating to their life), and especially not during the gout attack. Lastly, gout is more commonly found on 1st MTP joint (big toe), not on the knee (CPPD more commonly found in knee)." });

  Q2.sata({ id: "m12-rheum-treatment-04", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q64"],
    q: "Which of the following - if found in your patient highly suspicious of pseudogout - does not necessarily support the diagnosis of CPPD? (Choose multiple answers)",
    options: ["Chondrocalcinosis (deposition of calcium pyrophosphate) on imaging", "Osteoarthritis", "High uric acid level", "Dehydration", "Attack lasting 7-10 days"],
    a: [2, 4], why: "These are characteristics that support Gout. Pseudogout typically lasts for a few days~ few weeks (takes longer to reach a peak compared to gout)." });

  Q2.sba({ id: "m12-rheum-treatment-05", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q66"],
    q: "True or False: X-ray is the best way to diagnose chronic osteoarthritis",
    options: ["True", "False"],
    a: 1, why: "False - osteoarthritis is a clinical diagnosis (symptoms such as joint pain, stiffness, chronic >6weeks, and worse with activity; without other causes of arthritis). X-ray is used for staging OA." });

  Q2.sba({ id: "m12-rheum-treatment-06", lec: L, ref: "#steroid-role", src: ["hippo-neuro-Q1"],
    q: "Which of the following statements regarding steroid use for rheumatologic disease is FALSE?",
    options: ["Intramuscular injections work better for patients who are non-compliant with oral steroids", "Acute gout flare is an indication for high dose steroids", "Side effects from chronic steroid use include weight gain, osteoporosis, and GI upset", "Polymyalgia rheumatica is an indication for medium dose steroids", "Recurrent UTIs are a contraindication for steroids"],
    a: 1, why: "An acute gout flare is an indication for medium dose steroids (25-30 mg daily x 3 weeks → taper by 5 mg every 3 days). High dose steroid indications include ANCA-associated vasculitis, lupus nephritis, inflammatory myositis, and giant cell arteritis." });

  Q2.sba({ id: "m12-rheum-treatment-07", lec: L, ref: "#steroid-role", src: ["hippo-neuro-Q2"],
    q: "Which of the following statements regarding intra-articular injections is FALSE?",
    options: ["A red, hot, swollen joint should never receive an intra-articular steroid injection", "Uncommon complications of intra-articular injections include tendon ruptures, post-injection flares, and infection", "A diagnostic arthrocentesis should be sent for culture (+ Gram stain), cell count, and crystals", "Hyaluronic acid injection can help relieve joint pain and is a form of therapeutic arthrocentesis", "A joint aspirate containing a high number of neutrophils indicates a septic joint"],
    a: 0, why: "A red, hot, swollen joint could benefit from an intra-articular steroid injection if the patient is experiencing an acute gout flare or pseudogout, etc. Not every red, hot, swollen joint is a septic joint, but this should be ruled out by performing a diagnostic arthrocentesis." });

  Q2.sba({ id: "m12-rheum-treatment-08", lec: L, ref: "#steroid-role", src: ["hippo-neuro-Q3"],
    q: "Which of the following statements regarding medications for rheumatological conditions is FALSE?",
    options: ["Pregnancy is a contraindication for NSAID use", "Opioids are uncommonly used in rheumatological disease", "A patient with chronic kidney disease would be better off on a COXIB over an NSAID for their osteoarthritis", "Acetaminophen is an anti-inflammatory that can be used safely up to 3g/day in divided doses in a healthy person", "NSAIDs are indicated in rheumatoid arthritis but do not delay radiographic changes to bones and joints"],
    a: 3, why: "Acetaminophen is not an anti-inflammatory medication. It is an analgesic. It can be used safely up to 3g/day in divided doses in a healthy person but should be reduced in liver disease." });

  Q2.sba({ id: "m12-rheum-treatment-09", lec: L, ref: "#steroid-role", src: ["hippo-neuro-Q4"],
    q: "Which of the following statements regarding DMARD and biologic use for rheumatologic conditions is FALSE?",
    options: ["Biologics are very expensive treatment but have the potential to drive some rheumatologic conditions into remission", "Methotrexate requires baseline and monthly bloodwork to monitor for adverse effects like hepatotoxicity", "Hydroxychloroquine requires annual eye exams due to the risk of retinal toxicity", "Biologics act by targeting TNF and other inflammatory molecules", "DMARDs are 3rd line medications, after treatment failure with steroids and NSAIDs"],
    a: 4, why: "DMARDs are best used as early and aggressively as possible to prevent early joint damage. Most also take many weeks for their onset of action, so they ideally should be initiated within the first 3 months of symptom onset." });

  // flag: Option D showed the raw text "&darr;" because its arrow was escaped twice; it now shows the down arrow, so D reads decreased risk of infection. 02 - Rheumatology Treatments (Week 12) lists infection among the side effects of chronic prednisone, so a decreased risk is the one non-side effect and the key D stands. The stem's misspelling of hydroxychloroquine is also corrected. Reader report #297.
  Q2.sba({ id: "m12-rheum-treatment-10", lec: L, ref: "#steroid-role", src: ["module-msk-Q172"],
    q: "A 32 year-old woman presents with alopecia, malar rash, oral ulceration, pleurisy, and swollen MCP and PIP joints. Blood work comes back positive for ANA 1:640 with a speckled pattern, positive double-stranded DNA, and low complement. A diagnosis of systemic lupus erythematosus is made and you have decided to start prednisone and hydroxychloroquine. You discuss potential benefits and adverse effects of the medication. Which of the following are not side effects of prednisone?",
    options: ["Weight gain", "GI upset (gastritis)", "Mood and behaviour changes (psychosis)", "↓ risk of infection", "Acne", "Osteoporosis", "Avascular necrosis (bone death)", "Hypertension", "Hyperglycemia", "Cataracts + glaucoma", "Delayed wound healing", "All of the above are side effects of prednisone"],
    a: 3, why: "Prednisone increases the risk of infection. All of the other answers are potential complications of prednisone. Prednisone is a good treatment option to treat acute inflammation, but is not good long-term due to potential complications." });

  Q2.sba({ id: "m12-rheum-treatment-11", lec: L, ref: "#steroid-role", src: ["module-msk-Q173"],
    q: "A 75 year-old gentleman presents with a 2-day history of a red, swollen, exquisitely tender 1st MTP joint. He has a medical history consisting of end-stage renal disease, congestive heart failure requiring diuretic use, and poorly controlled diabetes. He drinks approximately 20 beers per week. Blood work shows elevated inflammatory markers and a normal urate. Synovial fluid aspiration of the MTP joint shows intracellular monosodium urate crystals, a cell count of 17.1 x 109, and negative culture and Gram stain. Which of following is the best treatment option of acute gout in this patient?",
    options: ["Oral prednisone 30 mg daily x 3 days, followed by taper", "Intra-articular prednisone", "Indomethacin (NSAID) 50 mg three times daily", "Advil 800 mg three times daily"],
    a: 1, why: "Given this patient’s comorbidities, the best treatment option for acute gout affecting one joint would be intra-articular steroids. Intra-articular steroids have minimal systemic absorption. Prednisone is relatively contraindicated due to his heart failure and diabetes, both of which can worsen with prednisone. NSAIDs should be avoided in patients with end-stage renal disease." });

  Q2.sba({ id: "m12-rheum-treatment-12", lec: L, ref: "#steroid-role", src: ["module-msk-Q174"],
    q: "A clinical clerk is rotating through an elective block in rheumatology and asked to obtain informed consent for joint aspiration for a 55 year-old gentleman presenting with acute monoarthritis of the right knee. After discussing potential benefits, the student then discusses potential complications of the procedure. Which of the following are not complications of arthrocentesis (joint aspiration)?",
    options: ["Joint infection (septic joint)", "Bleeding", "Tendon rupture", "Post injection flare", "All of the above are complications of joint aspiration"],
    a: 3, why: "Post injection flare and minimal systemic absorption of prednisone that can worsen hyperglycemia are complications of steroid injection, not joint aspiration - which does not involve injection of cortisone. Infection, bleeding, and tendon rupture are potential complications of inserting the needle, but are rare in clinical practice." });

  Q2.sba({ id: "m12-rheum-treatment-13", lec: L, ref: "#steroid-role", src: ["module-msk-Q176"],
    q: "A 65 year-old woman with a history of gastritis presents to clinic for suggestions regarding pain control for her hand osteoarthritis. She has previously tried occupational therapy, topical NSAIDs, acetaminophen, and glucosamine chondroitin with limited improvement of her symptoms. She wonders about trying an anti-inflammatory but is concerned about potential worsening of her gastritis. Which of the following NSAIDs has the least risk of GI toxicity?",
    options: ["Meloxicam", "Celecoxib", "Naproxen", "Ibuprofen", "Indomethacin"],
    a: 1, why: "Due to its selective inhibition of COX-2, celecoxib is associated with less GI toxicity than non-selective NSAIDs (i.e., all other available NSAIDs). Celecoxib can still result in gastritis and peptic ulcer disease and should be used with caution in this patient, possibly with a proton pump inhibitor." });

  Q2.sba({ id: "m12-rheum-treatment-14", lec: L, ref: "#steroid-role", src: ["module-msk-Q177"],
    q: "A 45 year-old woman with systemic lupus erythematosus has recently been referred to your rheumatology clinic. She has been taking hydroxychloroquine 400 mg PO daily for twenty years since she was initially diagnosed with lupus. Her disease is currently under control. She has not had any recent eye exam. What is the retinal finding of hydroxychloroquine that you would be concerned about?",
    options: ["Retinal detachment", "Cotton wool spots", "Papilledema", "Bull’s eye maculopathy", "Flame-shaped hemorrhages"],
    a: 3, why: "Bull’s eye maculopathy is a toxic retinopathy caused by hydroxychloroquine. It is important to tell patients about the potential complication when starting this medication and ensure they are getting annual eye exams to monitor for this complication." });

  Q2.sba({ id: "m12-rheum-treatment-15", lec: L, ref: "#steroid-role", src: ["module-msk-Q178"],
    q: "A 45 year-old gentleman with psoriatic arthritis on sulfasalazine presents to your clinic after developing a new skin rash. He reports a itchy, red rash on his arms and torso that started 2 weeks ago. He has had some relief of the pruritis with anti-histamines. He continues to have a raised, erythematous, urticarial rash on exam. He asks if it is caused by his sulfasalazine. Which of the following are not potential side effects of sulfasalazine?",
    options: ["Headaches", "Hepatotoxicity", "Reversible oligospermia", "Increased infections", "Skin rash", "Acute pneumonitis"],
    a: 5, why: "Acute pneumonitis (shortness of breath, cough, fever) is not associated with sulfasalazine, but rather methotrexate and less commonly leflunomide. This patient has a pruritic, erythematous rash with an urticarial appearance that is consistent with a drug rash. Both sulfasalazine and hydroxychloroquine can cause drug rashes. This patient should avoid sulfa drugs in the future." });

  Q2.sba({ id: "m12-rheum-treatment-16", lec: L, ref: "#steroid-role", src: ["module-msk-Q179"],
    q: "A 45 year-old gentleman with psoriatic arthritis is about to start a TNF inhibitor for his skin and joint disease. Which of the following is not a contraindication to starting a TNF inhibitor.",
    options: ["Recurrent infections", "Active malignancy", "Coronary artery disease", "Multiple sclerosis", "Congestive heart failure (Class III/IV)"],
    a: 2, why: "So long as patients do not have advance congestive heart failure, coronary artery disease is not a contraindication to starting biologic therapy with a TNF inhibitor. The rest of the conditions listed are relative or absolute contraindications to starting TNF inhibitors." });

  Q2.sba({ id: "m12-rheum-treatment-17", lec: L, ref: "#steroid-role", src: ["module-msk-Q180"],
    q: "A 24 year-old woman with rheumatoid arthritis is being worked up for biologic therapy after failing sulfasalazine and hydroxychloroquine. She wants to avoid using methotrexate and leflunomide because she wants to conceive in the near future. She has a family history of multiple sclerosis. Which class of biologic therapy should she avoid?",
    options: ["IL-6 inhibitors", "TNF inhibitors", "IL-1 inhibitors", "IL-17 inhibitors", "IL-12/23 inhibitors"],
    a: 1, why: "Due to potential for demyelinating disease, TNF inhibitors are avoided in patients with a personal or family history of multiple sclerosis. The other classes of biologics do not cause this. There is limited data available for some of the newer biologic medications and pregnancy, so the patient should be made aware about this before trying to conceive." });

  // note: LETTER REF; FLAG: One part of the notes says 15-20 mg daily x 4 weeks then taper quickly to 10 mg; the polymyalgia rheumatica section says x 2 weeks then a rapid taper to 10 mg "weekly" over a couple of weeks. Both continue with 1 mg every 4 weeks. The options avoid the duration.
  Q2.sba({ id: "m12-rheum-treatment-18", lec: L, ref: "#steroid-role", src: ["new-msk-Q54"],
    q: "How would you treat this? 65 year-old woman with acute-onset pain in pelvic and shoulder girdles bilaterally. ESR 50 mm/hr",
    options: ["Prednisone ~1 mg/kg daily, then a slow taper", "Prednisone 15-20 mg daily, then a slow taper", "IV methylprednisolone 1 g daily x 3 days", "Prednisone 25 mg daily x 3 days, then taper"],
    a: 1, why: "The notes on polymyalgia rheumatica: it \"typically does not require high-dose prednisone\"; the standard dose is 15-20 mg daily, then a rapid taper to 10 mg, then a slow taper by 1 mg every 4 weeks until off. It is self-limited (6 months to 2 years). “Prednisone ~1 mg/kg daily, then a slow taper” (high dose) is needed only if giant cell arteritis is also present (~15%), to decrease the risk of blindness. “IV methylprednisolone 1 g daily x 3 days” (pulse steroids) is for an emergency such as giant cell arteritis with vision involvement. “Prednisone 25 mg daily x 3 days, then taper” is the short acute gout course." });

  // flag: Built from the Schulich Reviews high-yield slide on synovial fluid cell count; checked against the upper-year note 02 - Rheumatology Treatments.
  Q2.sba({ id: "m12-rheum-treatment-19", lec: L, ref: "#steroid-role", src: ["reviews-msk-Q35"],
    q: "A knee aspirate from a febrile patient is cloudy, with a white cell count of 80,000 cells/mm³. What does this count most strongly suggest?",
    options: ["Osteoarthritis", "Non-septic inflammatory arthritis", "Normal synovial fluid", "Traumatic hemarthrosis", "Septic arthritis"],
    a: 4, why: "Synovial white cell count: <2,000 non-inflammatory (e.g., OA); ≥2,000 inflammatory; ≥50,000 suggests septic arthritis. Always send culture/gram stain and crystals as well." });

  Q2.sba({ id: "m12-rheum-treatment-20", lec: L, ref: "#steroid-role", src: ["workbook-msk-Q57"],
    q: "You have a patient coming to you for corticosteroid and anesthetic injection for subacromial bursitis. The patient asks what the risks are for having the injection. What are the risks?",
    options: ["Infection", "Bleeding and/or bruising", "Failure to relieve pain or confirm diagnosis", "Making the pain worse", "Adverse drug reactions", "Vasovagal reactions", "All of the above"],
    a: 6, why: "All of the above. All of these are possible. The consent principle: communicate risks that are frequent as well as those that are very serious — include everything any reasonable person would want to know. See bursitis and corticosteroids ." });

  Q2.sba({ id: "m12-rheum-treatment-21", lec: L, ref: "#steroid-role", src: ["workbook-msk-Q58"],
    q: "You have a patient coming to you for corticosteroid and anesthetic injection for trochanteric bursitis. You have previously explained the risk associated with receiving the injection. You are now assessing if there are any contraindications to administering this treatment to the patient. What from this list is a contraindication/relative contraindication to administering the injection?",
    options: ["Pregnancy", "History of coagulopathy", "Infection on the skin over the trochanter", "Inability to properly position the patient", "None of the above", "All of the above"],
    a: 5, why: "All of the above. In addition to those four, you must confirm that you have the patient's consent, the ability to manage an emergency situation, and adequate equipment, assistance and monitoring. See trochanteric bursitis ." });

})();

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

/* 12.5 Body Pain: Fibromyalgia and PMR · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-body-pain";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q245, new-msk-Q247, new-msk-Q248, new-msk-Q249, new-msk-Q304, new-msk-Q305, new-msk-Q306, new-msk-Q307, new-msk-Q308
  Q2.sba({ id: "m12-body-pain-01", lec: L, ref: "#pain-types", src: ["hippo-msk-Q59"],
    q: "You are meeting with your clerk friend Osler. For the past year, he has had unrelenting headaches, forgets things easily, and he never feels refreshed no matter how much he sleeps. You joke that he might be overworked and just needs a break, but he says that he also has severe chest pain, jaw pain, back pain, bilateral shoulder pain, leg pain, abdomen pain, AND hip pain. None of his doctors could explain his symptoms. You suspect he has a disorder relating to his descending (inhibitory) and ascending (facilitatory) pain pathways resulting in decreased serotonin and increased substance P and glutamate. This time you recommend all of the following treatments except which one?",
    options: ["Yoga and mindfulness techniques", "Pregabalin", "Amitriptyline", "Prednisone"],
    a: 3, why: "He likely has fibromyalgia. Prednisone shouldn’t be used for fibromyalgia." });

  Q2.sba({ id: "m12-body-pain-02", lec: L, ref: "#pain-types", src: ["module-msk-Q218"],
    q: "Mrs. Peterson was diagnosed with fibromyalgia by a rheumatologist and is seeing you today for ongoing care. She complains of pain throughout her body. The pain comes in spurts at times and interferes with activity. She is always tired and doesn’t feel like getting out of bed some mornings. You would like to try Mrs. Jones on a treatment for her fibromyalgia. Which is the following would NOT be an acceptable option for her condition?",
    options: ["Gabapentin 300mg three times a day", "Duloxetine 60mg daily", "Tylenol with codeine 3/300 three times a day as needed for pain", "Amytriptiline 10mg at bedtime", "Tai-chi"],
    a: 2, why: "Tylenol with codeine is not an acceptable option because it contains an opioid. Opioids have no role in the management of fibromyalgia and should be avoided. All the other options are accepted treatments for fibromyalgia." });

  Q2.sba({ id: "m12-body-pain-03", lec: L, ref: "#pain-types", src: ["module-msk-Q219"],
    q: "Jeannette is a 34 year old female who complaints of generalized achiness for the past 6 months. She complains that she has pain especially in her hands and feels like her joints are always swollen. She also complains of dry eyes and dry mouth. She can no longer work due to profound fatigue. She feels unrefreshed when she awakens in the morning. You review her chart and note a past history of irritable bowel syndrome and headaches which have been fully evaluated. You do some labs on her which reveal the following: Positive ANA 1:2560, positive rheumatoid factor 300, ENA positive for Ro Antibody. You do a fibromyalgia questionnaire and her Widespread Pain Index (WPI) is 8 and her Symptoms Severity Score (SS) is 6. Which of the following statements is TRUE?",
    options: ["Jeannette has lupus.", "Jeannette has an autoimmune disease that needs to be investigated and also has fibromyalgia.", "Jeannette’s pain is nociceptive.", "Jeannette does not have fibromyalgia."],
    a: 1, why: "Jeannette laboratory workup suggests she has an autoimmune disease. Based on the information provided (which does not include a joint exam), the differential would include rheumatoid arthritis, or any of the connective tissue diseases. However, she also describes chronic widespread pain for > 3 months duration. She meets criteria for Fibromyalgia based on the results of her WPI and SS scores. The best available answer is b." });

  // note: LETTER REF
  Q2.sba({ id: "m12-body-pain-04", lec: L, ref: "#pain-types", src: ["module-msk-Q220"],
    q: "Maria is a 53 year old female who was previously healthy. She was in a motor vehicle accident 5 years ago. She injured both of her legs below her knees. She now suffers from pain that has gotten progressively worse through her entire body. She feels pain when she someone touches her even lightly. She denies any numbness or tingling. She takes Percocet for her pain which helps slightly. On exam, she is well appearing. She is overweight. Her joints do not reveal any swelling, redness, or warmth. Neurologic exam for sensation is normal in the hands and feet. Her muscle exam demonstrates to reproducible weakness however she flinches noticeably with even just a light touch. Which of the following descriptions of central pain is correct?",
    options: ["It responds to very well to opioids.", "It is the result of damage to the peripheral nerves.", "Acute injury causes hyperalgesia.", "It is a disturbance of pain processing."],
    a: 3, why: "Central pain is a disturbance in pain processing. It does not respond well to opioids. It is not related to direct damage of the peripheral nerves. Hence choice “It is a disturbance of pain processing.” is correct." });

  Q2.sba({ id: "m12-body-pain-05", lec: L, ref: "#pain-types", src: ["module-msk-Q221"],
    q: "Mrs. Cadillac is a very pleasant woman you are seeing in followup in the clinic today. One month ago, she came in complaining of body aches especially in her shoulders. She needed help to dress herself. She had lost 15 lbs due to lack of interest in food. She complained of stiffness lasting throughout the morning and alleviated some time in the middle of the afternoon. You had done some labs which revealed ESR 73 mm/hr and CRP 17.8mg/L. You suspected she had PMR and put her on prednisone 20mg daily. She called you a week later telling you that you are her favorite doctor. She felt better right away. She continues to feel quite well but is worried about what the prednisone could be doing to her body. Which of the following is NOT a steroid related side effect that she could be experiencing?",
    options: ["Weight gain", "Bone loss", "Depression", "Swelling of the joints", "Insomnia"],
    a: 3, why: "All of the other listed side effects may be caused by steroids. Steroids may cause generalized swelling, but not of the joints." });

  Q2.sba({ id: "m12-body-pain-06", lec: L, ref: "#pain-types", src: ["module-msk-Q222"],
    q: "Mr. Jones is a 64 year old male who complains of pain in his back, thighs, without weakness for the past 3 months. He reports low grade fevers and has a weight loss of about 10 lbs. His ESR is elevated to 54 mm/hr and CRP is increased to 10.5mg/L. You suspect he has polymyalgia rheumatic and you initiate prednisone at a dose of 20mg/d. After one week, he returns to the clinic and reports that he is 10 percent better. Which of the following statements are true?",
    options: ["Mr. Jones’ response to prednisone confirms the diagnosis of PMR.", "Mr. Jones has had an inadequate response to the prednisone dose prescribed and therefore, the prednisone dose should be increased to 40mg a day.", "The diagnosis of PMR is incorrect and you should investigate Mr. Jones for other causes of his complaints.", "Mr. Jones needs more time on his current regimen of prednisone to get 100% better."],
    a: 2, why: "The patient has had an inadequate response to the prednisone trial after 1 week which suggests he may have a alternate diagnosis, not PMR. The patient should be reassessed for other causes of his complaints." });

  Q2.sba({ id: "m12-body-pain-07", lec: L, ref: "#pain-types", src: ["module-msk-Q223"],
    q: "Mrs. Abbey is a 74 year old female who has been complaining of pain and stiffness in her neck, shoulders, and back for the last three months. She reports her weight has dropped by about 5lbs because food no longer tastes good to her. She also has a hard time getting out of bed in the morning. She describes herself as a \"TinMan that needs some oil.\" She finds she feels a bit \"looser\" around mid afternoon. You suspect she has PMR. You order some labs that reveal the following: WBC 10.4 (4.0-11.0) Hemoglobin 112 (normal 120-148) Platelets 79 (normal 150-400) ESR 103mm/hr (normal 0-30) CRP 78 (normal 0-7.5) Which of the following is NOT a feature of PMR?",
    options: ["Anemia", "Thrombocytopenia", "Elevated CRP", "Morning stiffness > 1 hour", "Weight loss"],
    a: 1, why: "All of the choices are features of PMR except for thrombocytopenia. PMR can cause a reactive thrombocytosis but thrombocytopenia is not seen." });

  // note: LETTER REF
  Q2.sba({ id: "m12-body-pain-08", lec: L, ref: "#pain-types", src: ["new-msk-Q156"],
    q: "Mrs. Avery Smith is 70, active and on no medications. 3 months ago she began to notice pain and stiffness in her shoulders in the morning that got progressively worse. She had fatigue, lost her appetite and lost 10 lbs. Two months later her family doctor found a normal physical exam.\nWhich of the following is the best differential diagnosis for Avery's presentation?",
    options: ["Polymyalgia rheumatica, inflammatory myositis, inflammatory arthritis, fibromyalgia, cancer", "Septic arthritis, gout, pseudogout, reactive arthritis", "Rotator cuff tear, adhesive capsulitis, acromioclavicular osteoarthritis", "Cervical radiculopathy, brachial plexopathy, thoracic outlet syndrome"],
    a: 0, why: "Slide 48, \"How to differentiate PMR from other disorders\", lists exactly these as the conditions to sort out: fibromyalgia, myositis, inflammatory arthritis, osteoarthritis, cancer and infection. Bilateral girdle pain and stiffness with weight loss and fatigue in an older woman is a systemic, inflammatory-sounding picture. “Septic arthritis, gout, pseudogout, reactive arthritis” is the differential of an acute hot monoarthritis. Avery has no swollen joint, and her onset is insidious over months. “Rotator cuff tear, adhesive capsulitis, acromioclavi…” are local shoulder problems. They do not explain the fatigue, weight loss or bilateral morning stiffness. “Cervical radiculopathy, brachial plexopathy, thoraci…” are nerve problems. Her exam is normal, with no sensory or motor finding." });

  Q2.sba({ id: "m12-body-pain-09", lec: L, ref: "#pain-types", src: ["new-msk-Q157"],
    q: "Avery, 70, has 3 months of progressive shoulder pain and morning stiffness, fatigue, poor appetite and 10 lbs of weight loss. Her exam is normal, with no weakness. Blood tests: hemoglobin 103 (low), platelets 489 (high), normal white cells, ESR 73 mm/hr, CRP 65 mg/L.\nWhat is the most likely diagnosis?",
    options: ["Fibromyalgia", "Polymyositis", "Polymyalgia rheumatica", "Elderly-onset rheumatoid arthritis"],
    a: 2, why: "Slide 43, \"What is wrong with Avery?\": older woman (> 50) · pain and stiffness in the hips and shoulders · profound morning stiffness · insidious onset · fatigue · weight loss · elevated ESR/CRP, anemia, thrombocytosis. Slide 46: in PMR \"there is NOTHING wrong with the muscles · no weakness · other than pain, examination of muscles and joints is normal\". Fibromyalgia has no elevation of inflammatory markers, and its stiffness is everywhere, proximal and distal (slide 48). Avery's ESR and CRP are high. Myositis is weakness of proximal muscles, usually without pain (slide 48). Avery has pain and no weakness. Inflammatory arthritis involves distal joints with reduced active and passive range of motion (slide 48). Avery's exam is normal." });

  // note: LETTER REF
  Q2.sba({ id: "m12-body-pain-10", lec: L, ref: "#pain-types", src: ["new-msk-Q158"],
    q: "Avery, 70, has shoulder girdle pain and profound morning stiffness, a normal exam with no weakness, anemia, high platelets, and an ESR of 73 and CRP of 65. Her family doctor suspects polymyalgia rheumatica.\nWhich statement about her investigations is correct?",
    options: ["A normal creatine kinase would be needed before the diagnosis can be made", "The raised ESR and CRP alone are enough to start treatment without looking further", "A muscle biopsy is needed to confirm the diagnosis", "The raised ESR and CRP separate her from fibromyalgia, but other causes of raised markers, such as cancer, must be excluded"],
    a: 3, why: "Slide 48: fibromyalgia has no elevation of inflammatory markers, so Avery's raised ESR and CRP point away from it. Slide 54: \"Never treat based on an elevation of inflammatory markers alone; make sure there are no other reasons to explain the elevation\", and always reassess to rule out other causes of pain. Slide 48 names cancer (asymmetric, other symptoms) and infection among the mimics. PMR is a clinical diagnosis. Creatine kinase belongs to the workup of muscle pain for myositis (the fibromyalgia section's targeted tests), but no rule makes it a prerequisite. “The raised ESR and CRP alone are enough to start tre…” is exactly what slide 54 forbids. In PMR the muscles are histopathologically normal (slide 47), so a biopsy would show nothing." });

  Q2.sba({ id: "m12-body-pain-11", lec: L, ref: "#pain-types", src: ["new-msk-Q159"],
    q: "Avery, 70, is diagnosed with polymyalgia rheumatica. Other causes of her raised inflammatory markers have been considered. She has no headache, jaw pain or visual symptoms.\nWhat is the best next step in management?",
    options: ["Prednisone 1 mg/kg daily and an urgent temporal artery biopsy", "Prednisone 20 mg daily, held until she feels well and her markers settle", "Naproxen 500 mg twice daily and review in 6 weeks", "Methotrexate weekly with folic acid"],
    a: 1, why: "Slide 50: \"Avery was prescribed 20 mg of prednisone per day\", and in 12 hours she felt almost completely normal. Slide 52: prednisone 15-20 mg per day, depending on the patient's size, held on that dose until the patient is feeling well and the inflammatory markers have normalized, then a slow wean, usually after a month or two. Slide 49: PMR is exquisitely sensitive to corticosteroids, 90% better in 48 hours. High-dose prednisone is for giant cell arteritis. Avery has no cranial symptoms. No NSAID gives PMR's dramatic response; none of the mimics improves as quickly with steroids (slide 48), which is itself diagnostic. The deck treats PMR with prednisone alone." });

  // note: LETTER REF
  Q2.sba({ id: "m12-body-pain-12", lec: L, ref: "#pain-types", src: ["new-msk-Q160"],
    q: "Avery, 70, felt almost completely normal within 12 hours of starting prednisone 20 mg daily for polymyalgia rheumatica. She has now been well on that dose for a month and her inflammatory markers have normalized.\nWhich plan for the rest of her treatment is best?",
    options: ["Stop prednisone now, since her symptoms and markers have resolved", "Taper by 5 mg every week until off, then stop follow-up", "Taper over 16-18 months (15, then 12.5, then 10 mg a month each, then down 1 mg a month), with calcium, vitamin D and an antiresorptive", "Continue 20 mg daily for 2 years, then stop"],
    a: 2, why: "Slide 53: prednisone 15 mg × 1 month, 12.5 mg × 1 month, 10 mg × 1 month, then down 1 mg per month, 16-18 months in total. Slide 51: Avery was treated for 18 months in all before stopping. Slide 55: anyone expected to take more than 7.5 mg of prednisone for more than 3 months needs bone protection: calcium 1500 mg a day, vitamin D 1000-2000 IU a day, and anti-resorptive therapy. Slide 54: the average course is about 2 years, some patients need low-dose prednisone much longer, and relapses are common. Stopping abruptly invites relapse; the deck tapers slowly over many months. “Taper by 5 mg every week until off, then stop follow-up” is far too fast, and the deck keeps reassessing because relapse is common. Holding a high dose for 2 years ignores the taper and maximizes steroid harm." });

  Q2.sba({ id: "m12-body-pain-13", lec: L, ref: "#pain-types", src: ["workbook-msk-Q41"],
    q: "Which of the following statements is true?",
    options: ["Repetitive strain injuries (RSI) are caused by maximal or over the maximal exertion", "Around 5% of the Canadian General population experience chronic pain", "Opioid analgesics can result in Respiratory depression, mental clouding, nausea/vomiting, constipation, drug tolerance", "The majority of the chronic pain are caused through the nociceptive pathway whereas the acute pain are usually neuropathic"],
    a: 2, why: "All of those are side effects of opioids . Each other option has a specific error: “Repetitive strain injuries (RSI) are caused by maxim…” — RSI is caused by sub maximal exertion over a period of time without recovery (sitting in a funny position for too long), not maximal exertion. “Around 5% of the Canadian General population experie…” — around 30%, not 5%, of the Canadian general population experience chronic pain. “The majority of the chronic pain are caused through…” — backwards: chronic pain is more neuropathic, acute pain more nociceptive. See 06 - Understanding and Managing Chronic Pain ." });

  // note: LETTER REF
  Q2.sba({ id: "m12-body-pain-14", lec: L, ref: "#pain-types", src: ["workbook-msk-Q43"],
    q: "What is the dose referred to as the 'watchful dose' in opioid management?",
    options: ["20 mg/day", "50 mg/day", "200 mg/day", "90 mg/day"],
    a: 3, why: "90 mg/day of morphine or equivalent is the \"watchful dose\" — where significant increases in side effects such as constipation appear, and where the risk of drug diversion/sale rises. To manage risk at this level, some suggest titrating opioids for a 30% increase in function or reduction in pain. “200 mg/day” is the old answer: in previous years 200 mg was the watchful dose; the updated guidelines moved it to 90 mg." });

  Q2.sba({ id: "m12-body-pain-15", lec: L, ref: "#pain-types", src: ["workbook-msk-Q44"],
    q: "Which of the following is false about ASA?",
    options: ["Indication: pain, fever, anti-inflammatory in high doses, anti-thrombotic in low dose", "Contraindications include hypersensitivity reactions to NSAIDs and children with fever (risks of Reyes syndrome)", "Adverse drug reaction includes GI bleeding, tinnitus in high doses, hypersensitivities, prolonged bleeding", "Aspirin has little to no toxicity and mortality risk"],
    a: 3, why: "There is significant risk of overdose with aspirin, due to rapid saturation of the drug's conjugation system — once conjugation saturates, kinetics shift and levels climb disproportionately. A-C are all accurate: dose-dependent indications, contraindication in children with fever because of Reye syndrome , and the ADR profile including tinnitus at high doses." });

  Q2.sba({ id: "m12-body-pain-16", lec: L, ref: "#pain-types", src: ["workbook-msk-Q45"],
    q: "Which of the following does not have anti-inflammatory effects?",
    options: ["Acetylsalicylic acid", "Acetaminophen", "Ibuprofen", "Naproxen", "All of the above"],
    a: 1, why: "Acetaminophen has antipyretic and analgesic effects but essentially no anti-inflammatory effects — which is exactly what separates it from the NSAIDs . All the other listed drugs do have anti-inflammatory effects." });

})();
